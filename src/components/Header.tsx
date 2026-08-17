import React, { useState, useEffect } from 'react';
import { Mail, Volume2, VolumeX, Heart, Menu, X } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingData';

interface Props {
  onReopenEnvelope: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<Props> = ({
  onReopenEnvelope,
  activeTab,
  setActiveTab,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audio] = useState(() => {
    const a = new Audio('https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=romantic-wedding-acoustic-112191.mp3');
    a.loop = true;
    a.volume = 0.3;
    return a;
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    if (isPlayingAudio) {
      audio.pause();
      setIsPlayingAudio(false);
    } else {
      audio.play().then(() => {
        setIsPlayingAudio(true);
      }).catch(e => console.log('Audio autoplay blocked', e));
    }
  };

  const navLinks = [
    { id: 'details', label: 'Details & Timeline' },
    { id: 'menu', label: 'Menu' },
    { id: 'accommodation', label: 'Accommodation' },
    { id: 'gallery', label: 'Gallery' },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#F4F6FA]/95 text-[#223A5E] border-[#B3C7DC] backdrop-blur-md shadow-sm py-3'
          : 'bg-[#F4F6FA]/80 text-[#223A5E] border-transparent backdrop-blur-sm py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo / Monogram */}
        <button
          onClick={() => {
            setActiveTab('hero');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center space-x-3 text-left group"
        >
          <div className="w-10 h-10 rounded-full bg-[#6E8EA9] text-[#FFFFFF] flex items-center justify-center font-serif font-medium text-xs tracking-wider transition-transform group-hover:scale-105">
            T&K
          </div>
          <div>
            <span className="font-serif text-xl tracking-wide text-[#223A5E] block leading-tight">
              Tia & Keshav
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#8EA8C4] font-sans block">
              Est. 2027 â€¢ Salt Rock
            </span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-[0.2em] font-sans font-medium">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`transition-colors relative py-1 ${
                activeTab === link.id
                  ? 'text-[#6E8EA9] font-bold'
                  : 'text-[#223A5E] hover:text-[#8EA8C4]'
              }`}
            >
              {link.label}
              {activeTab === link.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6E8EA9] rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          {/* Audio Player Toggle */}
          <button
            onClick={toggleAudio}
            className={`p-2 rounded-full border transition-all flex items-center space-x-1.5 text-xs font-sans uppercase tracking-wider ${
              isPlayingAudio
                ? 'bg-[#6E8EA9] text-[#FFFFFF] border-[#6E8EA9]'
                : 'bg-[#FFFFFF] border-[#B3C7DC] text-[#223A5E] hover:border-[#8EA8C4]'
            }`}
            title={isPlayingAudio ? 'Mute Music' : 'Play Music'}
          >
            {isPlayingAudio ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline text-[10px] px-1 font-sans">
              {isPlayingAudio ? 'Music On' : 'Music'}
            </span>
          </button>

          {/* Re-open Envelope button */}
          <button
            onClick={onReopenEnvelope}
            className="px-4 py-2 rounded-full bg-[#6E8EA9] text-[#FFFFFF] border border-[#6E8EA9] hover:bg-[#223A5E] transition-all flex items-center space-x-2 text-xs uppercase tracking-widest font-sans font-medium shadow-sm"
            title="Open Interactive Envelope Invitation"
          >
            <Mail className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Invitation</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#223A5E] hover:text-[#223A5E]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F4F6FA] border-b border-[#B3C7DC] px-4 pt-3 pb-6 space-y-3 font-sans">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className="block w-full text-left py-2 px-3 rounded-lg text-[#223A5E] hover:bg-[#F4F6FA] text-sm uppercase tracking-widest font-serif"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

