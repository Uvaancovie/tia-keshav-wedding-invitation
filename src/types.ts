export interface Guest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  status: 'attending' | 'declined' | 'pending';
  plusOneAllowed: boolean;
  plusOneName?: string;
  plusOneAttending?: boolean;
  menuSelection?: MenuSelection;
  plusOneMenuSelection?: MenuSelection;
  dietaryRequirements?: string;
  message?: string;
  tableNumber?: string;
  lastReminderSentAt?: string;
  reminderCount?: number;
  rsvpDate?: string;
}

export interface MenuSelection {
  starter: string;
  main: string;
  dessert: string;
}

export interface WeddingTimelineEvent {
  time: string;
  title: string;
  description: string;
  location: string;
  icon: string;
}

export interface MenuCategory {
  category: string;
  items: {
    name: string;
    description?: string;
    isVegetarian?: boolean;
    isVegan?: boolean;
    isGlutenFree?: boolean;
  }[];
}

export interface GalleryPhoto {
  id: string;
  url: string;
  title: string;
  caption?: string;
  category: 'couple' | 'engagement' | 'venue' | 'guest_uploads';
  uploadedBy?: string;
  likes: number;
  date: string;
  objectPosition?: string;
  orientation?: 'portrait' | 'landscape';
}

export interface EmailReminderLog {
  id: string;
  recipientEmail: string;
  recipientName: string;
  subject: string;
  body: string;
  sentAt: string;
  status: 'sent' | 'delivered' | 'failed';
}

export interface AIReminderRequest {
  guestName: string;
  daysRemaining: number;
  tone: 'warm' | 'gentle' | 'formal' | 'playful';
  customNotes?: string;
}
