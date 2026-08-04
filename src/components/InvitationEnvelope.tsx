import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingData';

interface Props {
  onOpen: () => void;
  isOpen: boolean;
}

interface FloatingPetalProps {
  delay: number;
  duration: number;
  xStart: number;
  size: number;
  rotation: number;
}

// Rose Petal component for ambient floating animation
const FloatingPetal: React.FC<FloatingPetalProps> = ({ delay, duration, xStart, size, rotation }) => (
  <motion.div
    initial={{ y: -50, x: `${xStart}vw`, opacity: 0, rotate: 0 }}
    animate={{
      y: ['0vh', '110vh'],
      x: [`${xStart}vw`, `${xStart + (rotation % 2 === 0 ? 8 : -8)}vw`],
      opacity: [0, 0.8, 0.8, 0],
      rotate: [0, rotation],
    }}
    transition={{
      duration,
      repeat: Infinity,
      delay,
      ease: 'linear',
    }}
    className="absolute top-0 pointer-events-none z-10"
  >
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#c47b5c" className="opacity-70 filter drop-shadow-sm">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  </motion.div>
);

export const InvitationEnvelope: React.FC<Props> = ({ onOpen, isOpen }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [sealBroken, setSealBroken] = useState(false);

  const handleSealClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    setSealBroken(true);
    setTimeout(() => {
      onOpen();
    }, 1400);
  };

  if (isOpen) return null;

  // Generate 12 falling rose petals with varied timing
  const petals = [
    { delay: 0, duration: 8, xStart: 10, size: 20, rotation: 180 },
    { delay: 1.5, duration: 10, xStart: 25, size: 24, rotation: -220 },
    { delay: 3, duration: 7, xStart: 40, size: 18, rotation: 140 },
    { delay: 0.8, duration: 9, xStart: 60, size: 22, rotation: -160 },
    { delay: 2.2, duration: 11, xStart: 75, size: 26, rotation: 250 },
    { delay: 4, duration: 8.5, xStart: 88, size: 19, rotation: -190 },
    { delay: 1, duration: 12, xStart: 18, size: 21, rotation: 300 },
    { delay: 2.8, duration: 9.5, xStart: 50, size: 25, rotation: -270 },
    { delay: 0.4, duration: 10.5, xStart: 82, size: 20, rotation: 210 },
  ];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.8 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#2d2d2a]/85 backdrop-blur-md p-4 overflow-hidden"
      >
        {/* Ambient Floating Rose Petals */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {petals.map((p, idx) => (
            <FloatingPetal key={idx} {...p} />
          ))}
        </div>

        <div className="relative max-w-xl w-full flex flex-col items-center font-sans z-20">
          {/* Instructions Header */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-6 text-[#fcfaf7]"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#5A5A40]/40 border border-[#e0d7c6]/40 text-[#e0d7c6] text-[10px] uppercase tracking-[0.25em] font-sans mb-3">
              <Sparkles className="w-3 h-3 text-[#e0d7c6]" />
              <span>You Are Cordially Invited</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-light tracking-wide">
              {WEDDING_DETAILS.bride} & {WEDDING_DETAILS.groom}
            </h2>
            <p className="text-xs font-light text-[#e0d7c6] mt-2 italic font-serif">
              Tap the wax seal to unbox your invitation
            </p>
          </motion.div>

          {/* Envelope Card Container */}
          <motion.div
            className="relative w-full aspect-[4/3] max-w-md bg-[#fcfaf7] rounded-3xl shadow-2xl border border-[#e0d7c6] overflow-hidden flex flex-col items-center justify-center p-6 text-center group cursor-pointer"
            onClick={handleSealClick}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            {/* Corner Decorative Rose Sprigs */}
            <div className="absolute top-3 left-3 opacity-30 text-[#5A5A40]">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L9.5 7.5L4 10L9.5 12.5L12 18L14.5 12.5L20 10L14.5 7.5L12 2Z" />
              </svg>
            </div>
            <div className="absolute bottom-3 right-3 opacity-30 text-[#5A5A40]">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L9.5 7.5L4 10L9.5 12.5L12 18L14.5 12.5L20 10L14.5 7.5L12 2Z" />
              </svg>
            </div>

            {/* Envelope Flap Animation Overlay */}
            <motion.div
              className="absolute top-0 left-0 right-0 h-1/2 bg-[#f5f2ed] border-b border-[#e0d7c6] shadow-md origin-top flex items-end justify-center pb-2 z-10"
              animate={isOpening ? { rotateX: -180, opacity: 0 } : { rotateX: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
            />

            {/* Inner Invitation Card Body */}
            <motion.div
              className="relative z-0 space-y-3 py-4 px-2 max-w-xs mx-auto text-[#4a4a40]"
              animate={isOpening ? { y: -10, scale: 1.02 } : { y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="w-12 h-12 mx-auto rounded-full bg-[#f5f2ed] border border-[#e0d7c6] flex items-center justify-center text-[#5A5A40] shadow-sm">
                <Heart className="w-5 h-5 fill-[#5A5A40] text-[#5A5A40]" />
              </div>

              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest text-[#8b8b7a] font-semibold">Together with their families</p>
                <h3 className="text-3xl font-serif text-[#2d2d2a] font-normal">
                  Tia & Keshav
                </h3>
                <p className="text-[10px] font-sans text-[#5A5A40] font-semibold tracking-wider uppercase">
                  Request the pleasure of your company
                </p>
              </div>

              <div className="border-t border-b border-[#e0d7c6] py-2.5 my-2 text-[#4a4a40] text-xs font-sans tracking-wider space-y-0.5">
                <p className="font-semibold text-[#2d2d2a]">SATURDAY, 13 FEBRUARY 2027</p>
                <p className="text-[#6b6b5b]">Salt Rock Hotel & Country Club</p>
                <p className="text-[#5A5A40] font-medium">South Africa</p>
              </div>

              <p className="text-[10px] text-[#8b8b7a] italic font-serif">
                Click wax seal below to enter wedding details
              </p>
            </motion.div>

            {/* Interactive Wax Seal Button */}
            <motion.div
              className="absolute z-20 bottom-6 left-1/2 -translate-x-1/2"
              animate={sealBroken ? { scale: [1, 1.5, 0], opacity: [1, 1, 0] } : { scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSealClick();
                }}
                className="w-16 h-16 rounded-full bg-[#5A5A40] text-[#f5f5f0] shadow-xl border-2 border-[#e0d7c6] flex flex-col items-center justify-center hover:bg-[#4a4a35] active:scale-95 transition-all group"
                aria-label="Open Invitation"
              >
                <span className="text-base font-serif font-bold tracking-tighter text-[#f5f5f0]">
                  T&K
                </span>
                <span className="text-[8px] tracking-widest uppercase text-[#e0d7c6] font-sans -mt-0.5 font-bold">
                  OPEN
                </span>
              </button>
            </motion.div>
          </motion.div>

          {/* Skip direct button */}
          <button
            onClick={onOpen}
            className="mt-6 text-xs text-[#e0d7c6] hover:text-white transition-colors underline underline-offset-4"
          >
            Skip animation & enter website &rarr;
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};


