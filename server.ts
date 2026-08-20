import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_GUESTS, INITIAL_PHOTOS } from './src/data/weddingData.js';
import { Guest, GalleryPhoto, EmailReminderLog } from './src/types.js';

const app = express();
const DEFAULT_PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

// In-memory store initialized with default data
let guestStore: Guest[] = [...INITIAL_GUESTS];
let photoStore: GalleryPhoto[] = [...INITIAL_PHOTOS];
let emailLogs: EmailReminderLog[] = [];

// Lazy load Gemini AI Client
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (err) {
      console.error('Failed to initialize Gemini AI client:', err);
    }
  }
  return aiClient;
}

// --- API ROUTES ---

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// GET all guests
app.get('/api/rsvps', (req, res) => {
  res.json({ success: true, guests: guestStore });
});

// POST RSVP (from guest submission)
app.post('/api/rsvps', (req, res) => {
  const { guestId, name, email, status, plusOneAttending, plusOneName, menuSelection, plusOneMenuSelection, dietaryRequirements, message } = req.body;

  if (!email || !status) {
    return res.status(400).json({ success: false, message: 'Email and RSVP status are required.' });
  }

  // Find existing guest by ID or Email
  let guestIndex = guestStore.findIndex(g => (guestId && g.id === guestId) || g.email.toLowerCase() === email.toLowerCase());

  const now = new Date().toISOString().split('T')[0];

  if (guestIndex >= 0) {
    guestStore[guestIndex] = {
      ...guestStore[guestIndex],
      status,
      plusOneAttending: status === 'attending' ? (plusOneAttending ?? guestStore[guestIndex].plusOneAttending) : false,
      plusOneName: plusOneName || guestStore[guestIndex].plusOneName,
      menuSelection: status === 'attending' ? menuSelection : undefined,
      plusOneMenuSelection: (status === 'attending' && plusOneAttending) ? plusOneMenuSelection : undefined,
      dietaryRequirements: dietaryRequirements || '',
      message: message || '',
      rsvpDate: now
    };
    return res.json({ success: true, guest: guestStore[guestIndex], isNew: false });
  } else {
    // Create new RSVP entry
    const newGuest: Guest = {
      id: 'g_' + Date.now(),
      name: name || 'Guest',
      email,
      status,
      plusOneAllowed: !!plusOneAttending || !!plusOneName,
      plusOneAttending: status === 'attending' ? plusOneAttending : false,
      plusOneName,
      menuSelection: status === 'attending' ? menuSelection : undefined,
      plusOneMenuSelection: (status === 'attending' && plusOneAttending) ? plusOneMenuSelection : undefined,
      dietaryRequirements: dietaryRequirements || '',
      message: message || '',
      rsvpDate: now
    };
    guestStore.push(newGuest);
    return res.json({ success: true, guest: newGuest, isNew: true });
  }
});

// POST Host Create or Edit Guest
app.post('/api/guests/manage', (req, res) => {
  const guestData = req.body as Guest;
  if (!guestData.id) {
    guestData.id = 'g_' + Date.now();
    guestStore.push(guestData);
  } else {
    const idx = guestStore.findIndex(g => g.id === guestData.id);
    if (idx >= 0) {
      guestStore[idx] = { ...guestStore[idx], ...guestData };
    } else {
      guestStore.push(guestData);
    }
  }
  res.json({ success: true, guests: guestStore });
});

// DELETE guest
app.delete('/api/guests/:id', (req, res) => {
  const { id } = req.params;
  guestStore = guestStore.filter(g => g.id !== id);
  res.json({ success: true, guests: guestStore });
});

// AI Draft Reminder Email
app.post('/api/ai/generate-reminder', async (req, res) => {
  const { guestName, daysRemaining, tone = 'warm', customNotes } = req.body;
  const name = guestName || 'Friend';
  
  const ai = getAIClient();
  if (ai) {
    try {
      const prompt = `You are helping Tia and Keshav write a friendly wedding RSVP reminder email to their guest "${name}".
Wedding Date: February 13, 2027 at Salt Rock, South Africa.
    RSVP Deadline: 20th of September.
Days Remaining until RSVP Deadline: ${daysRemaining || 'a few weeks'}.
Tone requested: ${tone}.
Additional notes from hosts: ${customNotes || 'None'}.

Please draft:
1. Subject line (engaging, pleasant, non-demanding)
2. Body of the email (warmly asking them to confirm their attendance and select their menu choices on the wedding website).

Keep it concise (150-200 words), beautiful, and heartwarming. Return JSON with keys "subject" and "body". Do not use markdown backticks in output.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      const responseText = response.text || '';
      // Parse JSON if possible
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return res.json({ success: true, subject: parsed.subject, body: parsed.body });
      }
      return res.json({
        success: true,
        subject: `Friendly Wedding Reminder: We can't wait to celebrate with you!`,
        body: responseText
      });
    } catch (err: any) {
      console.error('Gemini AI generation error:', err);
    }
  }

  // Fallback template when AI is unavailable or no API key
  const fallbackSubject = `Friendly Reminder: Tia & Keshav's Wedding RSVP (Deadline: Sep 20th)`;
  const fallbackBody = `Dear ${name},\n\nWe are so excited for our upcoming wedding celebration at Salt Rock on February 13th, 2027!\n\nThis is a gentle reminder to please confirm your RSVP and select your menu preferences by 20th September so we can finalize catering arrangements with Salt Rock Hotel & Country Club.\n\nKindly visit our wedding website to respond.\n\nWith love,\nTia & Keshav`;

  res.json({ success: true, subject: fallbackSubject, body: fallbackBody });
});

// Send Automated Email Reminders (Simulation with Live Tracking)
app.post('/api/reminders/send', (req, res) => {
  const { guestIds, templateSubject, templateBody } = req.body;
  const nowStr = new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });

  const targetGuests = guestStore.filter(g => (guestIds && guestIds.length > 0) ? guestIds.includes(g.id) : g.status === 'pending');

  const newLogs: EmailReminderLog[] = [];

  targetGuests.forEach(guest => {
    // Fill placeholders
    const personalizedSubject = (templateSubject || "RSVP Reminder: Tia & Keshav's Wedding")
      .replace(/\{\{guest_name\}\}/g, guest.name);
    
    const personalizedBody = (templateBody || "Hi {{guest_name}}, please confirm your RSVP!")
      .replace(/\{\{guest_name\}\}/g, guest.name)
      .replace(/\{\{deadline\}\}/g, '20th September')
      .replace(/\{\{bride_groom\}\}/g, 'Tia & Keshav');

    // Update guest tracking info
    guest.lastReminderSentAt = nowStr;
    guest.reminderCount = (guest.reminderCount || 0) + 1;

    const logItem: EmailReminderLog = {
      id: 'log_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      recipientEmail: guest.email,
      recipientName: guest.name,
      subject: personalizedSubject,
      body: personalizedBody,
      sentAt: nowStr,
      status: 'sent'
    };
    newLogs.push(logItem);
    emailLogs.unshift(logItem);
  });

  res.json({
    success: true,
    sentCount: newLogs.length,
    logs: newLogs,
    updatedGuests: guestStore
  });
});

// GET Email Logs
app.get('/api/reminders/logs', (req, res) => {
  res.json({ success: true, logs: emailLogs });
});

// Photos API
app.get('/api/photos', (req, res) => {
  res.json({ success: true, photos: photoStore });
});

app.post('/api/photos', (req, res) => {
  const { url, title, caption, uploadedBy, category } = req.body;
  if (!url || !title) {
    return res.status(400).json({ success: false, message: 'Image URL and title are required.' });
  }

  const newPhoto: GalleryPhoto = {
    id: 'p_' + Date.now(),
    url,
    title,
    caption: caption || '',
    category: category || 'guest_uploads',
    uploadedBy: uploadedBy || 'Guest',
    likes: 0,
    date: new Date().toISOString().split('T')[0]
  };

  photoStore.unshift(newPhoto);
  res.json({ success: true, photo: newPhoto, photos: photoStore });
});

app.post('/api/photos/like/:id', (req, res) => {
  const { id } = req.params;
  const photo = photoStore.find(p => p.id === id);
  if (photo) {
    photo.likes += 1;
    return res.json({ success: true, likes: photo.likes });
  }
  res.status(404).json({ success: false, message: 'Photo not found' });
});

// --- VITE / EXPRESS PRODUCTION INTEGRATION ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const listenOnPort = (port: number) => {
    const server = app.listen(port, '0.0.0.0', () => {
      console.log(`Server is running on http://0.0.0.0:${port}`);
    });

    server.on('error', (err: NodeJS.ErrnoException) => {
      if (err.code === 'EADDRINUSE') {
        console.warn(`Port ${port} is in use, trying ${port + 1}...`);
        listenOnPort(port + 1);
        return;
      }

      throw err;
    });
  };

  listenOnPort(DEFAULT_PORT);
}

startServer();
