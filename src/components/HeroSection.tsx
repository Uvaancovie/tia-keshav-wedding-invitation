import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Heart, ChevronDown, Clock, Download, Image as ImageIcon } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingData';

interface Props {
  onDetailsClick: () => void;
  onGalleryClick: () => void;
}

export const HeroSection: React.FC<Props> = ({ onDetailsClick, onGalleryClick }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const weddingDate = new Date('2027-02-13T12:30:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const downloadIcs = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Tia and Keshav Wedding//EN
BEGIN:VEVENT
SUMMARY:Tia & Keshav's Wedding Celebration
DESCRIPTION:Ceremony at Salt Rock Hotel (12:30pm) followed by Reception at Salt Rock Country Club (15:30pm). Please note: No outside food/drink permitted.
LOCATION:Salt Rock Hotel & Country Club, Dolphin Coast, South Africa
DTSTART:20270213T103000Z
DTEND:20270213T203000Z
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'Tia_and_Keshav_Wedding.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#fcfaf7]">
      {/* Subtle organic background accent gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#fcfaf7] via-[#f5f2ed] to-[#fcfaf7] opacity-80" />

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-[#2d2d2a] space-y-10">
        
        {/* Main Title & Invitation Announcement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="space-y-6"
        >
          <p className="italic text-2xl text-[#8b8b7a] font-serif">
            Please join us for the wedding of
          </p>

          <h1 className="text-6xl sm:text-8xl lg:text-9xl font-serif font-light tracking-tight text-[#2d2d2a] leading-tight">
            Tia <span className="font-serif italic text-4xl sm:text-6xl text-[#8b8b7a] font-normal">&</span> Keshav
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-lg sm:text-xl font-serif text-[#4a4a40] pt-2">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-[#5A5A40]" />
              <span className="tracking-wide">{WEDDING_DETAILS.dateFormatted}</span>
            </div>
            <span className="hidden sm:inline text-[#e0d7c6]">•</span>
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5 text-[#5A5A40]" />
              <span className="tracking-wide">Salt Rock, Dolphin Coast</span>
            </div>
          </div>
        </motion.div>

        {/* Featured Banner Preview Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-3xl mx-auto rounded-3xl overflow-hidden border border-[#e0d7c6] shadow-xl bg-white/60 p-3"
        >
          <div className="aspect-[21/9] sm:aspect-[2.4/1] rounded-2xl overflow-hidden relative">
            <img
              src="/src/assets/images/wedding_hero_banner_1785847104539.jpg"
              alt="Salt Rock Wedding"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2d2d2a]/60 via-transparent to-transparent flex items-end p-6">
              <p className="text-white text-xs uppercase tracking-[0.25em] font-sans">
                Salt Rock Hotel & Country Club • South Africa
              </p>
            </div>
          </div>
        </motion.div>

        {/* Countdown Timer in Natural Tones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-white/80 border border-[#e0d7c6] rounded-2xl p-6 max-w-xl mx-auto shadow-sm"
        >
          <div className="flex items-center justify-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#8b8b7a] font-sans font-semibold mb-4">
            <Clock className="w-4 h-4 text-[#5A5A40]" />
            <span>Countdown to Celebration</span>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:gap-4 text-center">
            <div className="p-3 rounded-xl bg-[#f5f2ed] border border-[#e0d7c6]">
              <span className="text-2xl sm:text-3xl font-serif text-[#2d2d2a] block">
                {timeLeft.days}
              </span>
              <span className="text-[10px] text-[#8b8b7a] uppercase tracking-widest font-sans">Days</span>
            </div>
            <div className="p-3 rounded-xl bg-[#f5f2ed] border border-[#e0d7c6]">
              <span className="text-2xl sm:text-3xl font-serif text-[#2d2d2a] block">
                {timeLeft.hours}
              </span>
              <span className="text-[10px] text-[#8b8b7a] uppercase tracking-widest font-sans">Hours</span>
            </div>
            <div className="p-3 rounded-xl bg-[#f5f2ed] border border-[#e0d7c6]">
              <span className="text-2xl sm:text-3xl font-serif text-[#2d2d2a] block">
                {timeLeft.minutes}
              </span>
              <span className="text-[10px] text-[#8b8b7a] uppercase tracking-widest font-sans">Mins</span>
            </div>
            <div className="p-3 rounded-xl bg-[#f5f2ed] border border-[#e0d7c6]">
              <span className="text-2xl sm:text-3xl font-serif text-[#2d2d2a] block">
                {timeLeft.seconds}
              </span>
              <span className="text-[10px] text-[#8b8b7a] uppercase tracking-widest font-sans">Secs</span>
            </div>
          </div>
        </motion.div>

        {/* Action CTAs in Natural Tones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 font-sans"
        >
          <button
            onClick={onDetailsClick}
            className="w-full sm:w-auto bg-[#5A5A40] text-[#f5f5f0] px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#4a4a35] transition-all shadow-md"
          >
            Explore Schedule & Venues
          </button>

          <button
            onClick={onGalleryClick}
            className="w-full sm:w-auto border border-[#5A5A40] text-[#5A5A40] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#5A5A40] hover:text-white transition-all flex items-center justify-center space-x-2"
          >
            <ImageIcon className="w-4 h-4" />
            <span>Photo Gallery</span>
          </button>

          <button
            onClick={downloadIcs}
            className="w-full sm:w-auto border border-[#e0d7c6] bg-white text-[#4a4a40] px-5 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:border-[#8b8b7a] transition-all flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4 text-[#5A5A40]" />
            <span>Save To Calendar</span>
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="pt-6">
          <button
            onClick={onDetailsClick}
            className="text-[#8b8b7a] hover:text-[#2d2d2a] transition-colors animate-bounce inline-block"
            aria-label="Scroll Down"
          >
            <ChevronDown className="w-7 h-7" />
          </button>
        </div>
      </div>
    </section>
  );
};

