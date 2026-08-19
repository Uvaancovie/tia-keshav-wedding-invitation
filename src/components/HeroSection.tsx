import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, ChevronDown, Clock, Download, Image as ImageIcon } from 'lucide-react';
import { COUPLE_ASSETS, WEDDING_DETAILS } from '../data/weddingData';
import { CroppedPhoto } from './CroppedPhoto';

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
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#F4F6FA]">
      {/* Subtle organic background accent gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#F4F6FA] via-[#FFFFFF] to-[#F4F6FA] opacity-80" />

      {/* Hero Content Grid */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center text-[#223A5E] space-y-10">
        
        {/* Main Title & Invitation Announcement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="space-y-6"
        >
          <p className="italic text-[clamp(1.25rem,4vw,1.5rem)] text-[#8EA8C4] font-serif">
            Please join us for the wedding of
          </p>

          <h1 className="font-serif font-light leading-[1.05] tracking-tight text-[#223A5E] text-[clamp(2.75rem,12vw,7.5rem)] break-words">
            Tia <span className="italic text-[#8EA8C4] text-[0.32em] align-middle">&</span> Keshav
          </h1>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-base sm:text-xl font-serif text-[#223A5E] pt-2">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#6E8EA9] shrink-0" />
              <span className="tracking-wide">{WEDDING_DETAILS.dateFormatted}</span>
            </div>
            <span className="hidden sm:inline text-[#B3C7DC]">•</span>
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#6E8EA9] shrink-0" />
              <span className="tracking-wide">Salt Rock, Dolphin Coast</span>
            </div>
          </div>
        </motion.div>

        {/* Featured Banner Preview Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-3xl mx-auto rounded-3xl overflow-hidden border border-[#B3C7DC] shadow-xl bg-white/60 p-3"
        >
          <div className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[2.2/1] rounded-2xl overflow-hidden relative">
            <CroppedPhoto
              src={COUPLE_ASSETS.roseHeart.src}
              alt="Tia and Keshav at their beach proposal"
              objectPosition={COUPLE_ASSETS.roseHeart.objectPosition}
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#223A5E]/60 via-transparent to-transparent flex items-end p-4 sm:p-6">
              <p className="text-white text-[10px] sm:text-xs uppercase tracking-[0.25em] font-sans leading-snug">
                Salt Rock Hotel &amp; Country Club • South Africa
              </p>
            </div>
          </div>
        </motion.div>

        {/* Countdown Timer in Natural Tones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="bg-white/80 border border-[#B3C7DC] rounded-2xl p-6 max-w-xl mx-auto shadow-sm"
        >
          <div className="flex items-center justify-center space-x-2 text-xs uppercase tracking-[0.2em] text-[#8EA8C4] font-sans font-semibold mb-4">
            <Clock className="w-4 h-4 text-[#6E8EA9]" />
            <span>Countdown to Celebration</span>
          </div>

          <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
            <div className="p-2 sm:p-3 rounded-xl bg-[#FFFFFF] border border-[#B3C7DC]">
              <span className="text-xl sm:text-3xl font-serif text-[#223A5E] block tabular-nums">
                {timeLeft.days}
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#8EA8C4] uppercase tracking-widest font-sans">Days</span>
            </div>
            <div className="p-2 sm:p-3 rounded-xl bg-[#FFFFFF] border border-[#B3C7DC]">
              <span className="text-xl sm:text-3xl font-serif text-[#223A5E] block tabular-nums">
                {timeLeft.hours}
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#8EA8C4] uppercase tracking-widest font-sans">Hours</span>
            </div>
            <div className="p-2 sm:p-3 rounded-xl bg-[#FFFFFF] border border-[#B3C7DC]">
              <span className="text-xl sm:text-3xl font-serif text-[#223A5E] block tabular-nums">
                {timeLeft.minutes}
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#8EA8C4] uppercase tracking-widest font-sans">Mins</span>
            </div>
            <div className="p-2 sm:p-3 rounded-xl bg-[#FFFFFF] border border-[#B3C7DC]">
              <span className="text-xl sm:text-3xl font-serif text-[#223A5E] block tabular-nums">
                {timeLeft.seconds}
              </span>
              <span className="text-[9px] sm:text-[10px] text-[#8EA8C4] uppercase tracking-widest font-sans">Secs</span>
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
            className="w-full sm:w-auto bg-[#6E8EA9] text-[#FFFFFF] px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#223A5E] transition-all shadow-md"
          >
            Explore Schedule & Venues
          </button>

          <button
            onClick={onGalleryClick}
            className="w-full sm:w-auto border border-[#6E8EA9] text-[#6E8EA9] px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#223A5E] hover:text-white transition-all flex items-center justify-center space-x-2"
          >
            <ImageIcon className="w-4 h-4" />
            <span>Photo Gallery</span>
          </button>

          <button
            onClick={downloadIcs}
            className="w-full sm:w-auto border border-[#B3C7DC] bg-white text-[#223A5E] px-5 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] font-medium hover:border-[#8EA8C4] transition-all flex items-center justify-center space-x-2"
          >
            <Download className="w-4 h-4 text-[#6E8EA9]" />
            <span>Save To Calendar</span>
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="pt-6">
          <button
            onClick={onDetailsClick}
            className="text-[#8EA8C4] hover:text-[#223A5E] transition-colors animate-bounce inline-block"
            aria-label="Scroll Down"
          >
            <ChevronDown className="w-7 h-7" />
          </button>
        </div>
      </div>
    </section>
  );
};

