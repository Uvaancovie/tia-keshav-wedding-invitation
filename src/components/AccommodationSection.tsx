import React from 'react';
import { Phone, Mail, Tag, Check, MapPin, ExternalLink } from 'lucide-react';
import { COUPLE_ASSETS, WEDDING_DETAILS } from '../data/weddingData';
import { CroppedPhoto } from './CroppedPhoto';

export const AccommodationSection: React.FC = () => {
  return (
    <section id="accommodation" className="py-20 bg-[#F4F6FA] text-[#223A5E] relative border-t border-[#B3C7DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="uppercase tracking-[0.3em] text-xs font-sans font-bold text-[#8EA8C4]">
            Where to Stay
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-[#223A5E]">
            Nearby Accommodation
          </h2>
          <p className="text-[#6E8EA9] font-serif italic text-base sm:text-lg">
            We have arranged special room rates for our wedding guests right at the ceremony venue.
          </p>
        </div>

        {/* Accommodation Featured Card */}
        <div className="max-w-4xl mx-auto bg-white border border-[#B3C7DC] rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#B3C7DC] text-[#6E8EA9] text-xs font-sans uppercase tracking-widest font-semibold">
                <Tag className="w-3.5 h-3.5" />
                <span>10% Bridal Party Discount</span>
              </div>

              <div>
                <h3 className="text-3xl font-serif text-[#223A5E] font-normal">
                  {WEDDING_DETAILS.accommodation.hotelName}
                </h3>
                <p className="text-xs font-sans text-[#6E8EA9] mt-1 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#6E8EA9] shrink-0" />
                  <span>Basil Hulett Drive, Salt Rock, Dolphin Coast</span>
                </p>
              </div>

              <div className="bg-[#F4F6FA] rounded-2xl p-4 border border-[#B3C7DC] space-y-2 font-sans">
                <p className="text-[#223A5E] text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#6E8EA9]" />
                  <span>Special Guest Offer</span>
                </p>
                <p className="text-[#223A5E] text-xs leading-relaxed font-light">
                  "{WEDDING_DETAILS.accommodation.offer}."
                </p>
                <p className="text-[11px] text-[#8EA8C4] italic">
                  How to redeem: {WEDDING_DETAILS.accommodation.instructions}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-[#223A5E]">
                <a
                  href={`tel:${WEDDING_DETAILS.accommodation.phone}`}
                  className="p-3 rounded-xl bg-[#FFFFFF] hover:bg-[#B3C7DC]/50 border border-[#B3C7DC] flex items-center space-x-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6E8EA9]" />
                  <span>{WEDDING_DETAILS.accommodation.phone}</span>
                </a>
                <a
                  href={`mailto:${WEDDING_DETAILS.accommodation.email}`}
                  className="p-3 rounded-xl bg-[#FFFFFF] hover:bg-[#B3C7DC]/50 border border-[#B3C7DC] flex items-center space-x-2 transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#6E8EA9] shrink-0" />
                  <span className="truncate">{WEDDING_DETAILS.accommodation.email}</span>
                </a>
              </div>
            </div>

            {/* Hotel Image / Call out side */}
            <div className="md:col-span-5 flex flex-col justify-between space-y-4 font-sans">
              <div className="rounded-2xl overflow-hidden border border-[#B3C7DC] aspect-[4/3] sm:aspect-video md:aspect-square relative shadow-sm">
                <CroppedPhoto
                  src={COUPLE_ASSETS.oceanBalcony.src}
                  alt="Ocean views at Salt Rock"
                  objectPosition={COUPLE_ASSETS.oceanBalcony.objectPosition}
                />
                <div className="absolute bottom-3 left-3 right-3 bg-[#F4F6FA]/90 backdrop-blur-md rounded-xl p-2.5 text-center text-xs text-[#223A5E] border border-[#B3C7DC] font-serif">
                  Direct Beachfront Access & Ocean Views
                </div>
              </div>

              <a
                href={WEDDING_DETAILS.accommodation.website}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 rounded-full bg-[#6E8EA9] text-[#FFFFFF] hover:bg-[#223A5E] font-semibold text-xs uppercase tracking-widest text-center flex items-center justify-center space-x-2 shadow-sm transition-all"
              >
                <span>Visit Salt Rock Hotel Website</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

