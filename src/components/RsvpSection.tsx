import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Heart, Utensils, User, Mail, Plus, Sparkles, AlertCircle, Edit } from 'lucide-react';
import { WEDDING_DETAILS, MENU_OPTIONS } from '../data/weddingData';
import { Guest, MenuSelection } from '../types';

interface Props {
  guests: Guest[];
  onRsvpSubmitted: () => void;
}

export const RsvpSection: React.FC<Props> = ({ guests, onRsvpSubmitted }) => {
  const [selectedGuestId, setSelectedGuestId] = useState<string>('');
  const [isNewGuest, setIsNewGuest] = useState<boolean>(false);
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'attending' | 'declined'>('attending');
  const [plusOneAttending, setPlusOneAttending] = useState(false);
  const [plusOneName, setPlusOneName] = useState('');

  // Main Guest Food
  const [starter, setStarter] = useState(MENU_OPTIONS[0].items[0].name);
  const [mainCourse, setMainCourse] = useState(MENU_OPTIONS[1].items[0].name);
  const [dessert, setDessert] = useState(MENU_OPTIONS[3].items[0].name);

  // Plus-One Food
  const [plusOneStarter, setPlusOneStarter] = useState(MENU_OPTIONS[0].items[0].name);
  const [plusOneMainCourse, setPlusOneMainCourse] = useState(MENU_OPTIONS[1].items[0].name);
  const [plusOneDessert, setPlusOneDessert] = useState(MENU_OPTIONS[3].items[0].name);

  const [dietaryRequirements, setDietaryRequirements] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submittedGuest, setSubmittedGuest] = useState<Guest | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Extract menu item lists
  const starters = MENU_OPTIONS.find((m) => m.category === 'Starters')?.items || [];
  const mains = MENU_OPTIONS.find((m) => m.category === 'Roasts & Mains')?.items || [];
  const desserts = MENU_OPTIONS.find((m) => m.category === 'Desserts')?.items || [];

  const handleSelectGuest = (id: string) => {
    setSelectedGuestId(id);
    if (id === 'NEW') {
      setIsNewGuest(true);
      setName('');
      setEmail('');
      setStatus('attending');
      setPlusOneAttending(false);
      setPlusOneName('');
      setDietaryRequirements('');
      setMessage('');
      setSubmittedGuest(null);
      return;
    }

    setIsNewGuest(false);
    const guest = guests.find((g) => g.id === id);
    if (guest) {
      setName(guest.name);
      setEmail(guest.email);
      setStatus(guest.status === 'declined' ? 'declined' : 'attending');
      setPlusOneAttending(!!guest.plusOneAttending);
      setPlusOneName(guest.plusOneName || '');
      if (guest.menuSelection) {
        setStarter(guest.menuSelection.starter || starters[0].name);
        setMainCourse(guest.menuSelection.main || mains[0].name);
        setDessert(guest.menuSelection.dessert || desserts[0].name);
      }
      if (guest.plusOneMenuSelection) {
        setPlusOneStarter(guest.plusOneMenuSelection.starter || starters[0].name);
        setPlusOneMainCourse(guest.plusOneMenuSelection.main || mains[0].name);
        setPlusOneDessert(guest.plusOneMenuSelection.dessert || desserts[0].name);
      }
      setDietaryRequirements(guest.dietaryRequirements || '');
      setMessage(guest.message || '');
      if (guest.rsvpDate && guest.status !== 'pending') {
        setSubmittedGuest(guest);
      } else {
        setSubmittedGuest(null);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);

    const menuSelection: MenuSelection = {
      starter,
      main: mainCourse,
      dessert
    };

    const plusOneMenuSelection: MenuSelection = {
      starter: plusOneStarter,
      main: plusOneMainCourse,
      dessert: plusOneDessert
    };

    try {
      const response = await fetch('/api/rsvps', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestId: isNewGuest ? undefined : selectedGuestId,
          name,
          email,
          status,
          plusOneAttending,
          plusOneName: plusOneAttending ? plusOneName : '',
          menuSelection: status === 'attending' ? menuSelection : undefined,
          plusOneMenuSelection: (status === 'attending' && plusOneAttending) ? plusOneMenuSelection : undefined,
          dietaryRequirements,
          message
        })
      });

      const data = await response.json();
      setSubmitting(false);

      if (data.success) {
        setSubmittedGuest(data.guest);
        onRsvpSubmitted();

        if (status === 'attending') {
          // Trigger celebration confetti!
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      } else {
        setErrorMsg(data.message || 'Failed to submit RSVP. Please try again.');
      }
    } catch (err) {
      setSubmitting(false);
      setErrorMsg('Network error. Please try again.');
    }
  };

  return (
    <section id="rsvp" className="py-20 bg-stone-950 text-stone-100 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kindly Respond</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif text-amber-50">
            RSVP for Tia & Keshav
          </h2>
          <p className="text-stone-400 font-light text-base sm:text-lg max-w-xl mx-auto">
            Please confirm your attendance and menu choices by <strong className="text-amber-300">{WEDDING_DETAILS.rsvpDeadline}</strong> for catering purposes.
          </p>
        </div>

        {/* Guest Select Dropdown / Quick Lookup */}
        <div className="bg-stone-900/90 border border-amber-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="space-y-2">
            <label className="block text-xs uppercase tracking-widest text-amber-300 font-sans font-medium">
              Select Your Name from Invited Guest List (Or Register New)
            </label>
            <select
              value={selectedGuestId}
              onChange={(e) => handleSelectGuest(e.target.value)}
              className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-3 text-stone-100 focus:outline-none focus:border-amber-400 text-sm font-sans"
            >
              <option value="">-- Choose your name from the list --</option>
              {guests.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name} ({g.email}) {g.status !== 'pending' ? `[Current Status: ${g.status.toUpperCase()}]` : ''}
                </option>
              ))}
              <option value="NEW">+ Not listed? Add your name as a new guest</option>
            </select>
          </div>

          {/* If RSVP has already been submitted for selected guest, show summary card with option to edit */}
          {submittedGuest && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-stone-900 border border-emerald-500/40 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${submittedGuest.status === 'attending' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
                    {submittedGuest.status === 'attending' ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                  </div>
                  <div>
                    <h3 className="text-xl font-serif text-amber-100">{submittedGuest.name}</h3>
                    <p className="text-xs text-stone-400">
                      RSVP Status: <strong className="uppercase text-amber-300">{submittedGuest.status}</strong> (Received: {submittedGuest.rsvpDate})
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSubmittedGuest(null)}
                  className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-300 text-xs font-sans flex items-center space-x-1"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Update RSVP</span>
                </button>
              </div>

              {submittedGuest.status === 'attending' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-stone-300 pt-2">
                  <div className="bg-stone-950/80 p-3 rounded-lg space-y-1">
                    <p className="font-semibold text-amber-200">Main Guest Menu:</p>
                    <p>• Starter: {submittedGuest.menuSelection?.starter}</p>
                    <p>• Main/Roast: {submittedGuest.menuSelection?.main}</p>
                    <p>• Dessert: {submittedGuest.menuSelection?.dessert}</p>
                  </div>

                  {submittedGuest.plusOneAttending && (
                    <div className="bg-stone-950/80 p-3 rounded-lg space-y-1">
                      <p className="font-semibold text-amber-200">Plus-One ({submittedGuest.plusOneName || 'Guest'}) Menu:</p>
                      <p>• Starter: {submittedGuest.plusOneMenuSelection?.starter}</p>
                      <p>• Main/Roast: {submittedGuest.plusOneMenuSelection?.main}</p>
                      <p>• Dessert: {submittedGuest.plusOneMenuSelection?.dessert}</p>
                    </div>
                  )}
                </div>
              )}

              {submittedGuest.dietaryRequirements && (
                <p className="text-xs text-stone-400 italic">
                  Dietary notes: {submittedGuest.dietaryRequirements}
                </p>
              )}

              {submittedGuest.message && (
                <p className="text-xs text-amber-200/80 border-t border-stone-800 pt-2">
                  "{submittedGuest.message}"
                </p>
              )}
            </motion.div>
          )}

          {/* RSVP FORM */}
          {(!submittedGuest || isNewGuest) && (
            <form onSubmit={handleSubmit} className="space-y-6 pt-2">
              {errorMsg && (
                <div className="p-4 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Basic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-sans text-stone-300">Your Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-sans text-stone-300">Email Address *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. priya@example.com"
                      className="w-full bg-stone-950 border border-stone-800 rounded-xl pl-9 pr-4 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* Attendance Buttons */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-widest text-amber-300 font-sans font-medium">
                  Will You Be Joining Us?
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setStatus('attending')}
                    className={`py-3 px-4 rounded-xl border font-sans text-sm font-semibold flex items-center justify-center space-x-2 transition-all ${
                      status === 'attending'
                        ? 'bg-emerald-950/80 border-emerald-400 text-emerald-300 shadow-lg shadow-emerald-950/40'
                        : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Joyfully Accepts</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStatus('declined')}
                    className={`py-3 px-4 rounded-xl border font-sans text-sm font-semibold flex items-center justify-center space-x-2 transition-all ${
                      status === 'declined'
                        ? 'bg-rose-950/80 border-rose-400 text-rose-300 shadow-lg shadow-rose-950/40'
                        : 'bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Regretfully Declines</span>
                  </button>
                </div>
              </div>

              {status === 'attending' && (
                <>
                  {/* Plus One Checkbox */}
                  <div className="bg-stone-950/60 rounded-xl p-4 border border-stone-800 space-y-3">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={plusOneAttending}
                        onChange={(e) => setPlusOneAttending(e.target.checked)}
                        className="w-4 h-4 accent-amber-500 rounded"
                      />
                      <span className="text-sm font-medium text-stone-200">
                        I am bringing a partner / plus-one guest
                      </span>
                    </label>

                    {plusOneAttending && (
                      <div className="pt-2">
                        <label className="block text-xs text-stone-400 mb-1">Partner / Plus-One Full Name</label>
                        <input
                          type="text"
                          value={plusOneName}
                          onChange={(e) => setPlusOneName(e.target.value)}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full bg-stone-900 border border-stone-700 rounded-lg px-3 py-2 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                        />
                      </div>
                    )}
                  </div>

                  {/* Food Menu Selections */}
                  <div className="space-y-4 pt-2">
                    <h3 className="text-lg font-serif text-amber-200 flex items-center gap-2">
                      <Utensils className="w-5 h-5 text-amber-400" />
                      <span>Meal Preferences (From PDF Menu)</span>
                    </h3>

                    {/* Main Guest Food */}
                    <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-3">
                      <h4 className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
                        Your Meal Choices ({name || 'Main Guest'})
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-[11px] text-stone-400 mb-1">Starter</label>
                          <select
                            value={starter}
                            onChange={(e) => setStarter(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-700 rounded-lg p-2 text-xs text-stone-200"
                          >
                            {starters.map((item) => (
                              <option key={item.name} value={item.name}>
                                {item.name} {item.isVegetarian ? '(Veg)' : ''}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] text-stone-400 mb-1">Main Course / Roast</label>
                          <select
                            value={mainCourse}
                            onChange={(e) => setMainCourse(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-700 rounded-lg p-2 text-xs text-stone-200"
                          >
                            {mains.map((item) => (
                              <option key={item.name} value={item.name}>
                                {item.name} {item.isVegetarian ? '(Veg)' : ''}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-[11px] text-stone-400 mb-1">Dessert</label>
                          <select
                            value={dessert}
                            onChange={(e) => setDessert(e.target.value)}
                            className="w-full bg-stone-900 border border-stone-700 rounded-lg p-2 text-xs text-stone-200"
                          >
                            {desserts.map((item) => (
                              <option key={item.name} value={item.name}>
                                {item.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Plus One Food if attending */}
                    {plusOneAttending && (
                      <div className="bg-stone-950 p-4 rounded-xl border border-stone-800 space-y-3">
                        <h4 className="text-xs uppercase tracking-wider text-amber-300 font-semibold">
                          Plus-One Meal Choices ({plusOneName || 'Plus-One Guest'})
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[11px] text-stone-400 mb-1">Starter</label>
                            <select
                              value={plusOneStarter}
                              onChange={(e) => setPlusOneStarter(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-700 rounded-lg p-2 text-xs text-stone-200"
                            >
                              {starters.map((item) => (
                                <option key={item.name} value={item.name}>
                                  {item.name} {item.isVegetarian ? '(Veg)' : ''}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] text-stone-400 mb-1">Main Course / Roast</label>
                            <select
                              value={plusOneMainCourse}
                              onChange={(e) => setPlusOneMainCourse(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-700 rounded-lg p-2 text-xs text-stone-200"
                            >
                              {mains.map((item) => (
                                <option key={item.name} value={item.name}>
                                  {item.name} {item.isVegetarian ? '(Veg)' : ''}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] text-stone-400 mb-1">Dessert</label>
                            <select
                              value={plusOneDessert}
                              onChange={(e) => setPlusOneDessert(e.target.value)}
                              className="w-full bg-stone-900 border border-stone-700 rounded-lg p-2 text-xs text-stone-200"
                            >
                              {desserts.map((item) => (
                                <option key={item.name} value={item.name}>
                                  {item.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Dietary Requirements */}
                    <div className="space-y-1">
                      <label className="block text-xs font-sans text-stone-300">
                        Dietary Requirements / Food Allergies
                      </label>
                      <input
                        type="text"
                        value={dietaryRequirements}
                        onChange={(e) => setDietaryRequirements(e.target.value)}
                        placeholder="e.g. Vegetarian, Halal, Nut Allergy, Gluten-Free"
                        className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Message for Bride & Groom */}
              <div className="space-y-1">
                <label className="block text-xs font-sans text-stone-300">
                  Message for Tia & Keshav
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your warm wishes or excitement for our wedding day..."
                  className="w-full bg-stone-950 border border-stone-800 rounded-xl px-4 py-2.5 text-sm text-stone-100 focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-semibold text-base shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center space-x-2"
              >
                <Heart className="w-5 h-5 fill-stone-950" />
                <span>{submitting ? 'Submitting RSVP...' : 'Submit Wedding RSVP'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
