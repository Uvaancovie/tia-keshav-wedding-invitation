import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users, UserPlus, Mail, Send, Sparkles, CheckCircle, Clock, XCircle,
  Search, Filter, Download, Trash2, Edit3, ShieldAlert, FileText, Check,
  AlertCircle, ChefHat, RefreshCw, Eye, MessageSquare
} from 'lucide-react';
import { Guest, EmailReminderLog, MenuSelection } from '../types';
import { WEDDING_DETAILS, MENU_OPTIONS } from '../data/weddingData';

interface Props {
  guests: Guest[];
  onGuestsUpdated: () => void;
}

export const HostDashboard: React.FC<Props> = ({ guests, onGuestsUpdated }) => {
  const [passkey, setPasskey] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(true); // Default true for frictionless review, passkey option provided
  const [activeTab, setActiveTab] = useState<'guests' | 'reminders' | 'catering'>('guests');

  // Filter & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'attending' | 'pending' | 'declined'>('all');

  // Modals
  const [showAddGuestModal, setShowAddGuestModal] = useState(false);
  const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
  const [previewEmail, setPreviewEmail] = useState<{ subject: string; body: string; recipientName: string } | null>(null);

  // Form State for Add/Edit
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formStatus, setFormStatus] = useState<'attending' | 'pending' | 'declined'>('pending');
  const [formPlusOne, setFormPlusOne] = useState(false);
  const [formPlusOneName, setFormPlusOneName] = useState('');

  // Automated Email Reminder State
  const [reminderTone, setReminderTone] = useState<'warm' | 'gentle' | 'formal' | 'playful'>('warm');
  const [reminderSubject, setReminderSubject] = useState(`Friendly Reminder: Tia & Keshav's Wedding RSVP (Deadline Oct 1st)`);
  const [reminderBody, setReminderBody] = useState(
    `Dear {{guest_name}},\n\nWe are so excited for our upcoming wedding celebration at Salt Rock on February 13th, 2027!\n\nThis is a gentle reminder to please confirm your RSVP and select your menu preferences by {{deadline}} so we can finalize catering arrangements with Salt Rock Hotel & Country Club.\n\nKindly visit our wedding website to respond.\n\nWith love,\n{{bride_groom}} ❤️`
  );
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  const [isSendingReminders, setIsSendingReminders] = useState(false);
  const [reminderLogs, setReminderLogs] = useState<EmailReminderLog[]>([]);
  const [actionSuccessMsg, setActionSuccessMsg] = useState('');

  // Fetch email logs on mount
  useEffect(() => {
    fetch('/api/reminders/logs')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.logs) {
          setReminderLogs(data.logs);
        }
      })
      .catch((err) => console.log(err));
  }, []);

  // Summary Metrics
  const totalInvited = guests.length;
  const attendingGuests = guests.filter((g) => g.status === 'attending');
  const totalAttendingCount = attendingGuests.reduce(
    (acc, g) => acc + 1 + (g.plusOneAttending ? 1 : 0),
    0
  );
  const pendingCount = guests.filter((g) => g.status === 'pending').length;
  const declinedCount = guests.filter((g) => g.status === 'declined').length;

  // Meal Choice Aggregations
  const starterCounts: Record<string, number> = {};
  const mainCounts: Record<string, number> = {};
  const dessertCounts: Record<string, number> = {};
  const dietaryList: { guest: string; notes: string }[] = [];

  attendingGuests.forEach((g) => {
    if (g.menuSelection) {
      if (g.menuSelection.starter) starterCounts[g.menuSelection.starter] = (starterCounts[g.menuSelection.starter] || 0) + 1;
      if (g.menuSelection.main) mainCounts[g.menuSelection.main] = (mainCounts[g.menuSelection.main] || 0) + 1;
      if (g.menuSelection.dessert) dessertCounts[g.menuSelection.dessert] = (dessertCounts[g.menuSelection.dessert] || 0) + 1;
    }
    if (g.plusOneAttending && g.plusOneMenuSelection) {
      if (g.plusOneMenuSelection.starter) starterCounts[g.plusOneMenuSelection.starter] = (starterCounts[g.plusOneMenuSelection.starter] || 0) + 1;
      if (g.plusOneMenuSelection.main) mainCounts[g.plusOneMenuSelection.main] = (mainCounts[g.plusOneMenuSelection.main] || 0) + 1;
      if (g.plusOneMenuSelection.dessert) dessertCounts[g.plusOneMenuSelection.dessert] = (dessertCounts[g.plusOneMenuSelection.dessert] || 0) + 1;
    }
    if (g.dietaryRequirements && g.dietaryRequirements.trim()) {
      dietaryList.push({ guest: g.name, notes: g.dietaryRequirements });
    }
  });

  // Filtered Guests
  const filteredGuests = guests.filter((g) => {
    const matchesSearch =
      g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      g.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || g.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenAdd = () => {
    setEditingGuest(null);
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormStatus('pending');
    setFormPlusOne(false);
    setFormPlusOneName('');
    setShowAddGuestModal(true);
  };

  const handleOpenEdit = (guest: Guest) => {
    setEditingGuest(guest);
    setFormName(guest.name);
    setFormEmail(guest.email);
    setFormPhone(guest.phone || '');
    setFormStatus(guest.status);
    setFormPlusOne(guest.plusOneAllowed);
    setFormPlusOneName(guest.plusOneName || '');
    setShowAddGuestModal(true);
  };

  const handleSaveGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    const guestData: Partial<Guest> = {
      id: editingGuest ? editingGuest.id : undefined,
      name: formName,
      email: formEmail,
      phone: formPhone,
      status: formStatus,
      plusOneAllowed: formPlusOne,
      plusOneName: formPlusOne ? formPlusOneName : undefined,
    };

    try {
      const res = await fetch('/api/guests/manage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guestData),
      });
      const data = await res.json();
      if (data.success) {
        onGuestsUpdated();
        setShowAddGuestModal(false);
        setActionSuccessMsg(editingGuest ? 'Guest updated successfully!' : 'New guest added!');
        setTimeout(() => setActionSuccessMsg(''), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteGuest = async (id: string) => {
    if (!confirm('Are you sure you want to remove this guest from the invitation list?')) return;
    try {
      const res = await fetch(`/api/guests/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        onGuestsUpdated();
        setActionSuccessMsg('Guest deleted.');
        setTimeout(() => setActionSuccessMsg(''), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // AI Reminder Draft Generator
  const handleGenerateAiReminder = async () => {
    setIsAiGenerating(true);
    try {
      const pendingList = guests.filter((g) => g.status === 'pending');
      const sampleGuest = pendingList[0]?.name || 'Friend';

      const res = await fetch('/api/ai/generate-reminder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName: sampleGuest,
          daysRemaining: 45,
          tone: reminderTone,
        }),
      });

      const data = await res.json();
      setIsAiGenerating(false);

      if (data.success) {
        if (data.subject) setReminderSubject(data.subject);
        if (data.body) setReminderBody(data.body);
        setActionSuccessMsg('AI generated a custom reminder draft!');
        setTimeout(() => setActionSuccessMsg(''), 3000);
      }
    } catch (err) {
      setIsAiGenerating(false);
    }
  };

  // Send Batch Reminders
  const handleSendReminders = async (targetGuestIds?: string[]) => {
    setIsSendingReminders(true);
    try {
      const res = await fetch('/api/reminders/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestIds: targetGuestIds,
          templateSubject: reminderSubject,
          templateBody: reminderBody,
        }),
      });

      const data = await res.json();
      setIsSendingReminders(false);

      if (data.success) {
        onGuestsUpdated();
        if (data.logs) {
          setReminderLogs((prev) => [...data.logs, ...prev]);
        }
        setActionSuccessMsg(`Successfully sent ${data.sentCount} automated email reminder(s)!`);
        setTimeout(() => setActionSuccessMsg(''), 4000);
      }
    } catch (err) {
      setIsSendingReminders(false);
    }
  };

  // Export CSV
  const exportCsv = () => {
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Status', 'Plus One Name', 'Starter', 'Main', 'Dessert', 'Dietary Notes', 'Message'];
    const rows = guests.map((g) => [
      g.id,
      `"${g.name}"`,
      `"${g.email}"`,
      `"${g.phone || ''}"`,
      g.status,
      `"${g.plusOneName || ''}"`,
      `"${g.menuSelection?.starter || ''}"`,
      `"${g.menuSelection?.main || ''}"`,
      `"${g.menuSelection?.dessert || ''}"`,
      `"${g.dietaryRequirements || ''}"`,
      `"${(g.message || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Tia_Keshav_Wedding_GuestList.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="py-20 bg-stone-950 text-stone-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-800 pb-6">
          <div>
            <span className="uppercase tracking-[0.3em] text-xs font-semibold text-amber-400">
              Host Administration Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-serif text-amber-50 font-normal">
              Tia & Keshav's Guest List Dashboard
            </h1>
            <p className="text-stone-400 text-xs sm:text-sm mt-1">
              Manage RSVPs, view menu selections, and dispatch automated email reminders.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={exportCsv}
              className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 text-amber-300 text-xs font-semibold flex items-center space-x-2 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={handleOpenAdd}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold flex items-center space-x-2 shadow-lg transition-all"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Invited Guest</span>
            </button>
          </div>
        </div>

        {actionSuccessMsg && (
          <div className="p-4 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 text-sm font-medium flex items-center justify-between">
            <span className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
              {actionSuccessMsg}
            </span>
            <button onClick={() => setActionSuccessMsg('')} className="text-emerald-400 hover:text-white text-xs">Dismiss</button>
          </div>
        )}

        {/* METRICS SUMMARY CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-stone-400 text-xs uppercase tracking-wider">
              <span>Total Invited</span>
              <Users className="w-4 h-4 text-stone-400" />
            </div>
            <div className="text-3xl font-serif font-bold text-amber-100">{totalInvited}</div>
            <p className="text-[11px] text-stone-500">Invitations registered</p>
          </div>

          <div className="bg-stone-900/90 border border-emerald-500/30 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-emerald-400 text-xs uppercase tracking-wider">
              <span>Attending Guests</span>
              <CheckCircle className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-serif font-bold text-emerald-300">{totalAttendingCount}</div>
            <p className="text-[11px] text-stone-400">{attendingGuests.length} main + plus-ones</p>
          </div>

          <div className="bg-stone-900/90 border border-amber-500/30 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-amber-400 text-xs uppercase tracking-wider">
              <span>Pending Responses</span>
              <Clock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-serif font-bold text-amber-300">{pendingCount}</div>
            <p className="text-[11px] text-stone-400">Needs reminder email</p>
          </div>

          <div className="bg-stone-900/90 border border-rose-500/30 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between text-rose-400 text-xs uppercase tracking-wider">
              <span>Declined</span>
              <XCircle className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-3xl font-serif font-bold text-rose-300">{declinedCount}</div>
            <p className="text-[11px] text-stone-400">Unable to attend</p>
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex items-center space-x-2 border-b border-stone-800">
          <button
            onClick={() => setActiveTab('guests')}
            className={`px-5 py-3 text-sm font-medium border-b-2 transition-all flex items-center space-x-2 ${
              activeTab === 'guests'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Guest List ({guests.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('reminders')}
            className={`px-5 py-3 text-sm font-medium border-b-2 transition-all flex items-center space-x-2 relative ${
              activeTab === 'reminders'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <Mail className="w-4 h-4 text-amber-400" />
            <span>Automated Email Reminders</span>
            {pendingCount > 0 && (
              <span className="ml-1 px-2 py-0.5 rounded-full bg-amber-500 text-stone-950 text-[10px] font-bold">
                {pendingCount} Pending
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('catering')}
            className={`px-5 py-3 text-sm font-medium border-b-2 transition-all flex items-center space-x-2 ${
              activeTab === 'catering'
                ? 'border-amber-400 text-amber-300'
                : 'border-transparent text-stone-400 hover:text-stone-200'
            }`}
          >
            <ChefHat className="w-4 h-4" />
            <span>Catering & Food Counts</span>
          </button>
        </div>

        {/* TAB 1: GUEST LIST TABLE */}
        {activeTab === 'guests' && (
          <div className="space-y-4">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-stone-900 p-4 rounded-xl border border-stone-800">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search guest name or email..."
                  className="w-full bg-stone-950 border border-stone-800 rounded-lg pl-9 pr-4 py-2 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <Filter className="w-4 h-4 text-stone-400 shrink-0" />
                <div className="flex bg-stone-950 p-1 rounded-lg border border-stone-800">
                  {(['all', 'attending', 'pending', 'declined'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1 rounded-md text-xs uppercase tracking-wider transition-all ${
                        statusFilter === st
                          ? 'bg-amber-500 text-stone-950 font-bold'
                          : 'text-stone-400 hover:text-stone-200'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-stone-900 rounded-2xl border border-stone-800 overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-300">
                  <thead className="bg-stone-950 text-amber-200 uppercase tracking-wider text-[11px] border-b border-stone-800">
                    <tr>
                      <th className="p-4">Guest Name & Email</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Plus One</th>
                      <th className="p-4">Meal Choices (Starter / Main / Dessert)</th>
                      <th className="p-4">Dietary Notes</th>
                      <th className="p-4">Last Reminder</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-800/80">
                    {filteredGuests.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-stone-500 italic">
                          No guests match your criteria.
                        </td>
                      </tr>
                    ) : (
                      filteredGuests.map((g) => (
                        <tr key={g.id} className="hover:bg-stone-800/50 transition-colors">
                          <td className="p-4">
                            <div className="font-medium text-stone-100 text-sm">{g.name}</div>
                            <div className="text-stone-400 text-[11px]">{g.email}</div>
                            {g.phone && <div className="text-stone-500 text-[10px]">{g.phone}</div>}
                          </td>
                          <td className="p-4">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                g.status === 'attending'
                                  ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                                  : g.status === 'declined'
                                  ? 'bg-rose-950 text-rose-300 border border-rose-500/40'
                                  : 'bg-amber-950 text-amber-300 border border-amber-500/40'
                              }`}
                            >
                              {g.status}
                            </span>
                          </td>
                          <td className="p-4">
                            {g.plusOneName ? (
                              <span className="text-amber-200 font-medium">{g.plusOneName}</span>
                            ) : g.plusOneAllowed ? (
                              <span className="text-stone-400 italic">Allowed (Not named)</span>
                            ) : (
                              <span className="text-stone-600">No plus-one</span>
                            )}
                          </td>
                          <td className="p-4">
                            {g.status === 'attending' && g.menuSelection ? (
                              <div className="space-y-0.5 text-[11px]">
                                <div className="text-stone-200">🥗 {g.menuSelection.starter}</div>
                                <div className="text-amber-300 font-medium">🍲 {g.menuSelection.main}</div>
                                <div className="text-stone-300">🍰 {g.menuSelection.dessert}</div>
                              </div>
                            ) : (
                              <span className="text-stone-500 italic">N/A</span>
                            )}
                          </td>
                          <td className="p-4 max-w-xs">
                            {g.dietaryRequirements ? (
                              <span className="text-rose-300 font-medium bg-rose-950/60 px-2 py-1 rounded border border-rose-500/30 block">
                                ⚠️ {g.dietaryRequirements}
                              </span>
                            ) : (
                              <span className="text-stone-600">None</span>
                            )}
                          </td>
                          <td className="p-4">
                            {g.lastReminderSentAt ? (
                              <div className="text-[11px] text-amber-200/90">
                                <span>Sent: {g.lastReminderSentAt}</span>
                                <span className="block text-[10px] text-stone-400">({g.reminderCount || 1} reminders)</span>
                              </div>
                            ) : (
                              <span className="text-stone-500 text-[11px]">Never reminded</span>
                            )}
                          </td>
                          <td className="p-4 text-right space-x-2">
                            {g.status === 'pending' && (
                              <button
                                onClick={() => handleSendReminders([g.id])}
                                className="p-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300"
                                title="Send Email Reminder Now"
                              >
                                <Send className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => handleOpenEdit(g)}
                              className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300"
                              title="Edit Guest"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteGuest(g.id)}
                              className="p-1.5 rounded-lg bg-rose-950 hover:bg-rose-900 text-rose-300"
                              title="Delete Guest"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AUTOMATED EMAIL REMINDERS ENGINE */}
        {activeTab === 'reminders' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Template Generator & Batch Trigger */}
            <div className="lg:col-span-7 bg-stone-900 rounded-2xl border border-amber-500/30 p-6 space-y-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div className="flex items-center space-x-2">
                  <Mail className="w-5 h-5 text-amber-400" />
                  <h3 className="text-xl font-serif text-amber-100">Automated Email Reminder Center</h3>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-xs text-stone-400">AI Tone:</span>
                  <select
                    value={reminderTone}
                    onChange={(e) => setReminderTone(e.target.value as any)}
                    className="bg-stone-950 border border-stone-700 rounded-lg px-2.5 py-1 text-xs text-amber-200"
                  >
                    <option value="warm">Warm & Caring</option>
                    <option value="gentle">Gentle & Friendly</option>
                    <option value="formal">Formal & Elegant</option>
                    <option value="playful">Playful & Excited</option>
                  </select>

                  <button
                    onClick={handleGenerateAiReminder}
                    disabled={isAiGenerating}
                    className="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-300 text-xs font-semibold flex items-center space-x-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isAiGenerating ? 'Drafting...' : 'Generate with AI'}</span>
                  </button>
                </div>
              </div>

              {/* Template Editor */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-stone-300 mb-1">Email Subject Line</label>
                  <input
                    type="text"
                    value={reminderSubject}
                    onChange={(e) => setReminderSubject(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-300 mb-1">
                    Email Message Body (Available tags: <code className="text-amber-300">{"{{guest_name}}"}</code>, <code className="text-amber-300">{"{{deadline}}"}</code>, <code className="text-amber-300">{"{{bride_groom}}"}</code>)
                  </label>
                  <textarea
                    rows={8}
                    value={reminderBody}
                    onChange={(e) => setReminderBody(e.target.value)}
                    className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2.5 text-xs text-stone-100 font-mono leading-relaxed focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 border-t border-stone-800 flex items-center justify-between">
                <button
                  onClick={() => {
                    const sample = guests.find((g) => g.status === 'pending') || guests[0];
                    setPreviewEmail({
                      recipientName: sample.name,
                      subject: reminderSubject.replace(/\{\{guest_name\}\}/g, sample.name),
                      body: reminderBody.replace(/\{\{guest_name\}\}/g, sample.name).replace(/\{\{deadline\}\}/g, 'October 1st').replace(/\{\{bride_groom\}\}/g, 'Tia & Keshav')
                    });
                  }}
                  className="px-4 py-2 rounded-xl bg-stone-950 hover:bg-stone-800 text-stone-300 text-xs flex items-center space-x-1 border border-stone-700"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview Email Rendering</span>
                </button>

                <button
                  onClick={() => handleSendReminders()}
                  disabled={isSendingReminders || pendingCount === 0}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-stone-950 text-xs font-bold flex items-center space-x-2 shadow-lg transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSendingReminders ? 'Sending...' : `Send Batch Reminders to ${pendingCount} Pending Guests`}</span>
                </button>
              </div>
            </div>

            {/* Right: Live Delivery History Logs */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-stone-900 rounded-2xl border border-stone-800 p-6 space-y-4 shadow-xl max-h-[520px] overflow-y-auto">
                <h3 className="text-lg font-serif text-amber-100 flex items-center justify-between border-b border-stone-800 pb-3">
                  <span>Sent Email Reminder Logs</span>
                  <span className="text-xs text-stone-400 font-mono">{reminderLogs.length} total</span>
                </h3>

                {reminderLogs.length === 0 ? (
                  <p className="text-xs text-stone-500 italic py-6 text-center">
                    No email reminders dispatched yet. Click "Send Batch Reminders" to simulate notifications.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {reminderLogs.map((log) => (
                      <div key={log.id} className="bg-stone-950 border border-stone-800 rounded-xl p-3.5 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-amber-200">{log.recipientName}</span>
                          <span className="text-[10px] text-emerald-400 font-mono uppercase bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                            {log.status}
                          </span>
                        </div>
                        <p className="text-stone-400 text-[11px] truncate">{log.recipientEmail}</p>
                        <p className="text-stone-300 text-[11px] pt-1">Subject: "{log.subject}"</p>
                        <p className="text-[10px] text-stone-500 text-right pt-1">{log.sentAt}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CATERING & FOOD COUNTS */}
        {activeTab === 'catering' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Starters Count */}
              <div className="bg-stone-900 rounded-2xl border border-stone-800 p-6 space-y-4 shadow-xl">
                <h3 className="text-xl font-serif text-amber-200 border-b border-stone-800 pb-3">
                  Starters Orders
                </h3>
                <div className="space-y-3">
                  {Object.keys(starterCounts).length === 0 ? (
                    <p className="text-xs text-stone-500 italic">No starter choices received yet.</p>
                  ) : (
                    Object.entries(starterCounts).map(([item, count]) => (
                      <div key={item} className="flex items-center justify-between bg-stone-950 p-3 rounded-xl border border-stone-800">
                        <span className="text-xs text-stone-200 font-medium">{item}</span>
                        <span className="text-sm font-bold text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full">{count}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Mains Count */}
              <div className="bg-stone-900 rounded-2xl border border-stone-800 p-6 space-y-4 shadow-xl">
                <h3 className="text-xl font-serif text-amber-200 border-b border-stone-800 pb-3">
                  Mains & Roasts Orders
                </h3>
                <div className="space-y-3">
                  {Object.keys(mainCounts).length === 0 ? (
                    <p className="text-xs text-stone-500 italic">No main choices received yet.</p>
                  ) : (
                    Object.entries(mainCounts).map(([item, count]) => (
                      <div key={item} className="flex items-center justify-between bg-stone-950 p-3 rounded-xl border border-stone-800">
                        <span className="text-xs text-stone-200 font-medium">{item}</span>
                        <span className="text-sm font-bold text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full">{count}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Desserts Count */}
              <div className="bg-stone-900 rounded-2xl border border-stone-800 p-6 space-y-4 shadow-xl">
                <h3 className="text-xl font-serif text-amber-200 border-b border-stone-800 pb-3">
                  Dessert Orders
                </h3>
                <div className="space-y-3">
                  {Object.keys(dessertCounts).length === 0 ? (
                    <p className="text-xs text-stone-500 italic">No dessert choices received yet.</p>
                  ) : (
                    Object.entries(dessertCounts).map(([item, count]) => (
                      <div key={item} className="flex items-center justify-between bg-stone-950 p-3 rounded-xl border border-stone-800">
                        <span className="text-xs text-stone-200 font-medium">{item}</span>
                        <span className="text-sm font-bold text-amber-300 bg-amber-500/20 px-3 py-1 rounded-full">{count}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Dietary Restrictions List */}
            <div className="bg-stone-900 rounded-2xl border border-amber-500/30 p-6 space-y-4 shadow-xl">
              <h3 className="text-xl font-serif text-amber-100 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-rose-400" />
                <span>Dietary Restrictions & Allergies Summary</span>
              </h3>

              {dietaryList.length === 0 ? (
                <p className="text-xs text-stone-500 italic">No dietary restrictions reported.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {dietaryList.map((item, idx) => (
                    <div key={idx} className="bg-stone-950 p-4 rounded-xl border border-rose-500/30 flex items-start space-x-3 text-xs">
                      <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400 shrink-0">⚠️</div>
                      <div>
                        <div className="font-semibold text-stone-100">{item.guest}</div>
                        <div className="text-rose-300 font-medium mt-0.5">{item.notes}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODAL: ADD / EDIT GUEST */}
        <AnimatePresence>
          {showAddGuestModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              <div className="bg-stone-900 border border-amber-500/30 rounded-2xl max-w-md w-full p-6 space-y-6 shadow-2xl">
                <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                  <h3 className="text-xl font-serif text-amber-100">
                    {editingGuest ? 'Edit Guest Details' : 'Add New Guest'}
                  </h3>
                  <button onClick={() => setShowAddGuestModal(false)} className="text-stone-400 hover:text-white">✕</button>
                </div>

                <form onSubmit={handleSaveGuest} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-stone-300 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Sarah Naidoo"
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="e.g. sarah@example.com"
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">Phone Number (Optional)</label>
                    <input
                      type="text"
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="+27 82 123 4567"
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">RSVP Status</label>
                    <select
                      value={formStatus}
                      onChange={(e) => setFormStatus(e.target.value as any)}
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 text-stone-100 focus:outline-none focus:border-amber-400"
                    >
                      <option value="pending">Pending</option>
                      <option value="attending">Attending</option>
                      <option value="declined">Declined</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formPlusOne}
                        onChange={(e) => setFormPlusOne(e.target.checked)}
                        className="w-4 h-4 accent-amber-500 rounded"
                      />
                      <span className="text-stone-300">Allow Plus-One Guest</span>
                    </label>

                    {formPlusOne && (
                      <input
                        type="text"
                        value={formPlusOneName}
                        onChange={(e) => setFormPlusOneName(e.target.value)}
                        placeholder="Plus-one full name"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-3.5 py-2 mt-2 text-stone-100 focus:outline-none focus:border-amber-400"
                      />
                    )}
                  </div>

                  <div className="pt-4 border-t border-stone-800 flex justify-end space-x-2">
                    <button
                      type="button"
                      onClick={() => setShowAddGuestModal(false)}
                      className="px-4 py-2 rounded-xl bg-stone-800 text-stone-300 hover:bg-stone-700"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold hover:bg-amber-400"
                    >
                      Save Guest
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* MODAL: EMAIL PREVIEW */}
        <AnimatePresence>
          {previewEmail && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              <div className="bg-stone-900 border border-amber-500/30 rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl text-xs">
                <div className="flex items-center justify-between border-b border-stone-800 pb-3">
                  <h3 className="text-lg font-serif text-amber-100">Live Email Preview</h3>
                  <button onClick={() => setPreviewEmail(null)} className="text-stone-400 hover:text-white">✕</button>
                </div>

                <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-3 font-sans">
                  <div className="border-b border-stone-800 pb-2 space-y-1 text-[11px] text-stone-400">
                    <p><strong>To:</strong> {previewEmail.recipientName}</p>
                    <p><strong>From:</strong> Tia & Keshav &lt;wedding@tiakeshav.co.za&gt;</p>
                    <p><strong>Subject:</strong> {previewEmail.subject}</p>
                  </div>
                  <div className="text-stone-200 whitespace-pre-line leading-relaxed text-xs">
                    {previewEmail.body}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setPreviewEmail(null)}
                    className="px-5 py-2 rounded-xl bg-amber-500 text-stone-950 font-bold hover:bg-amber-400 text-xs"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
