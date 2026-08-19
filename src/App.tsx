import React, { useState, useEffect } from 'react';
import { InvitationEnvelope } from './components/InvitationEnvelope';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { DetailsTimelineSection } from './components/DetailsTimelineSection';
import { MenuSection } from './components/MenuSection';
import { AccommodationSection } from './components/AccommodationSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { COUPLE_ASSETS, INITIAL_PHOTOS } from './data/weddingData';
import { GalleryPhoto } from './types';
import { CroppedPhoto } from './components/CroppedPhoto';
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
    <div className="min-h-screen bg-[#F4F6FA] text-[#223A5E] font-serif selection:bg-[#6E8EA9] selection:text-[#FFFFFF]">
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
      <footer className="bg-[#FFFFFF] border-t border-[#B3C7DC] py-12 text-center text-xs text-[#8EA8C4]">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-3xl mx-auto pb-4">
            {[
              { ...COUPLE_ASSETS.familyBench, alt: 'Tia, Keshav and family' },
              { ...COUPLE_ASSETS.gardenArch, alt: 'Tia and Keshav under the lights' },
              { ...COUPLE_ASSETS.beachHug, alt: 'Beachside embrace' },
              { ...COUPLE_ASSETS.holdingHands, alt: 'Tia and Keshav holding hands' },
            ].map((photo) => (
              <div
                key={photo.src}
                className="relative rounded-xl overflow-hidden border border-[#B3C7DC] aspect-square sm:aspect-[4/5]"
              >
                <CroppedPhoto
                  src={photo.src}
                  alt={photo.alt}
                  objectPosition={photo.objectPosition}
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center space-x-2 text-[#223A5E] font-serif text-2xl">
            <span>Tia</span>
            <Heart className="w-4 h-4 fill-[#6E8EA9] text-[#6E8EA9]" />
            <span>Keshav</span>
          </div>

          <p className="font-sans text-sm tracking-wide text-[#223A5E]">
            Saturday, 13 February 2027 • Salt Rock Hotel & Country Club, Dolphin Coast
          </p>

          <p className="text-[11px] text-[#8EA8C4] max-w-md mx-auto font-sans">
            We look forward to celebrating our special day with you!
          </p>

          <div className="pt-4 border-t border-[#B3C7DC] flex items-center justify-center space-x-4 text-[11px] font-sans uppercase tracking-widest">
            <button
              onClick={() => setShowEnvelope(true)}
              className="hover:text-[#223A5E] transition-colors flex items-center space-x-1.5 text-[#6E8EA9] font-semibold"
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

