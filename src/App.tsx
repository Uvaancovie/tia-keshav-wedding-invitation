import React, { useState, useEffect } from 'react';
import { InvitationEnvelope } from './components/InvitationEnvelope';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DetailsTimelineSection } from './components/DetailsTimelineSection';
import { MenuSection } from './components/MenuSection';
import { AccommodationSection } from './components/AccommodationSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { INITIAL_PHOTOS, WEDDING_DETAILS } from './data/weddingData';
import { GalleryPhoto } from './types';
import { Heart, Mail } from 'lucide-react';

export default function App() {
  const [showEnvelope, setShowEnvelope] = useState(true);
  const [activeTab, setActiveTab] = useState('hero');
  const [photos, setPhotos] = useState<GalleryPhoto[]>(INITIAL_PHOTOS);

  const fetchPhotos = async () => {
    try {
      const res = await fetch('/api/photos');
      const data = await res.json();
      if (data.success && data.photos) {
        setPhotos(data.photos);
      }
    } catch (err) {
      console.log('Error fetching photos, using local fallback', err);
    }
  };

  useEffect(() => {
    fetchPhotos();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfaf7] text-[#4a4a40] font-serif selection:bg-[#5A5A40] selection:text-[#f5f5f0]">
      {/* Interactive Unboxing Invitation Envelope */}
      <InvitationEnvelope
        isOpen={!showEnvelope}
        onOpen={() => setShowEnvelope(false)}
      />

      {/* Main Website Navigation Header */}
      <Header
        onReopenEnvelope={() => setShowEnvelope(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Body Views */}
      <main>
        <HeroSection
          onDetailsClick={() => scrollToSection('details')}
          onGalleryClick={() => scrollToSection('gallery')}
        />
        <DetailsTimelineSection />
        <MenuSection />
        <AccommodationSection />
        <PhotoGallerySection
          photos={photos}
          onPhotoAdded={(newPhoto) => setPhotos([newPhoto, ...photos])}
        />
      </main>

      {/* Footer */}
      <footer className="bg-[#f5f2ed] border-t border-[#e0d7c6] py-12 text-center text-xs text-[#8b8b7a]">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto pb-4">
            <div className="rounded-xl overflow-hidden border border-[#e0d7c6] aspect-square sm:aspect-[4/3]">
              <img
                src="/src/assets/wedding/WhatsApp%20Image%202026-08-15%20at%2016.43.43.jpeg"
                alt="Wedding memory"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-xl overflow-hidden border border-[#e0d7c6] aspect-square sm:aspect-[4/3]">
              <img
                src="/src/assets/wedding/WhatsApp%20Image%202026-08-15%20at%2016.43.44.jpeg"
                alt="Wedding memory"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex items-center justify-center space-x-2 text-[#2d2d2a] font-serif text-2xl">
            <span>Tia</span>
            <Heart className="w-4 h-4 fill-[#5A5A40] text-[#5A5A40]" />
            <span>Keshav</span>
          </div>

          <p className="font-sans text-sm tracking-wide text-[#4a4a40]">
            Saturday, 13 February 2027 • Salt Rock Hotel & Country Club, Dolphin Coast
          </p>

          <p className="text-[11px] text-[#8b8b7a] max-w-md mx-auto font-sans">
            We look forward to celebrating our special day with you!
          </p>

          <div className="pt-4 border-t border-[#e0d7c6] flex items-center justify-center space-x-4 text-[11px] font-sans uppercase tracking-widest">
            <button
              onClick={() => setShowEnvelope(true)}
              className="hover:text-[#2d2d2a] transition-colors flex items-center space-x-1.5 text-[#5A5A40] font-semibold"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Re-open Invitation Envelope</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

