import React from 'react';
import { Phone, Mail, Tag, Check, MapPin, ExternalLink } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingData';

export const AccommodationSection: React.FC = () => {
  return (
    <section id="accommodation" className="py-20 bg-[#fcfaf7] text-[#4a4a40] relative border-t border-[#e0d7c6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="uppercase tracking-[0.3em] text-xs font-sans font-bold text-[#8b8b7a]">
            Where to Stay
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-[#2d2d2a]">
            Nearby Accommodation
          </h2>
          <p className="text-[#6b6b5b] font-serif italic text-base sm:text-lg">
            We have arranged special room rates for our wedding guests right at the ceremony venue.
          </p>
        </div>

        {/* Accommodation Featured Card */}
        <div className="max-w-4xl mx-auto bg-white border border-[#e0d7c6] rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#f5f2ed] border border-[#e0d7c6] text-[#5A5A40] text-xs font-sans uppercase tracking-widest font-semibold">
                <Tag className="w-3.5 h-3.5" />
                <span>10% Bridal Party Discount</span>
              </div>

              <div>
                <h3 className="text-3xl font-serif text-[#2d2d2a] font-normal">
                  {WEDDING_DETAILS.accommodation.hotelName}
                </h3>
                <p className="text-xs font-sans text-[#6b6b5b] mt-1 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#5A5A40] shrink-0" />
                  <span>Basil Hulett Drive, Salt Rock, Dolphin Coast</span>
                </p>
              </div>

              <div className="bg-[#fcfaf7] rounded-2xl p-4 border border-[#e0d7c6] space-y-2 font-sans">
                <p className="text-[#2d2d2a] text-xs font-semibold flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Special Guest Offer</span>
                </p>
                <p className="text-[#4a4a40] text-xs leading-relaxed font-light">
                  "{WEDDING_DETAILS.accommodation.offer}."
                </p>
                <p className="text-[11px] text-[#8b8b7a] italic">
                  How to redeem: {WEDDING_DETAILS.accommodation.instructions}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-sans text-[#4a4a40]">
                <a
                  href={`tel:${WEDDING_DETAILS.accommodation.phone}`}
                  className="p-3 rounded-xl bg-[#f5f2ed] hover:bg-[#e0d7c6]/50 border border-[#e0d7c6] flex items-center space-x-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#5A5A40]" />
                  <span>{WEDDING_DETAILS.accommodation.phone}</span>
                </a>
                <a
                  href={`mailto:${WEDDING_DETAILS.accommodation.email}`}
                  className="p-3 rounded-xl bg-[#f5f2ed] hover:bg-[#e0d7c6]/50 border border-[#e0d7c6] flex items-center space-x-2 transition-colors truncate"
                >
                  <Mail className="w-4 h-4 text-[#5A5A40] shrink-0" />
                  <span className="truncate">{WEDDING_DETAILS.accommodation.email}</span>
                </a>
              </div>
            </div>

            {/* Hotel Image / Call out side */}
            <div className="md:col-span-5 flex flex-col justify-between space-y-4 font-sans">
              <div className="rounded-2xl overflow-hidden border border-[#e0d7c6] aspect-video md:aspect-square relative shadow-sm">
                <img
                  src="/src/assets/wedding/WhatsApp%20Image%202026-08-15%20at%2016.43.44%20(1).jpeg"
                  alt="Salt Rock Hotel"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-[#fcfaf7]/90 backdrop-blur-md rounded-xl p-2.5 text-center text-xs text-[#2d2d2a] border border-[#e0d7c6] font-serif">
                  Direct Beachfront Access & Ocean Views
                </div>
              </div>

              <a
                href={WEDDING_DETAILS.accommodation.website}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 rounded-full bg-[#5A5A40] text-[#f5f5f0] hover:bg-[#4a4a35] font-semibold text-xs uppercase tracking-widest text-center flex items-center justify-center space-x-2 shadow-sm transition-all"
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

