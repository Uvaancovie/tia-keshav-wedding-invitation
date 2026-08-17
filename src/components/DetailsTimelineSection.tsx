import React from 'react';
import { motion } from 'motion/react';
import { MapPin, AlertTriangle, Shirt, ExternalLink, Sun, Building2 } from 'lucide-react';
import { WEDDING_DETAILS, DAY_TIMELINE } from '../data/weddingData';

export const DetailsTimelineSection: React.FC = () => {
  return (
    <section id="details" className="py-20 bg-[#F4F6FA] text-[#223A5E] relative border-t border-[#B3C7DC]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="uppercase tracking-[0.3em] text-xs font-sans font-bold text-[#8EA8C4]">
            Event Guide & Schedule
          </span>
          <h2 className="text-4xl sm:text-5xl font-serif text-[#223A5E]">
            Wedding Details & Timeline
          </h2>
          <p className="text-[#6E8EA9] font-serif italic text-base sm:text-lg">
            Join us for an unforgettable beach ceremony followed by an intimate indoor celebration in Salt Rock.
          </p>
        </div>

        {/* Venue Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Ceremony Venue */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/90 rounded-2xl p-6 sm:p-8 border border-[#B3C7DC] shadow-sm flex flex-col justify-between"
          >
            <div className="relative rounded-xl overflow-hidden aspect-video mb-5 border border-[#B3C7DC]">
              <img
                src="/WhatsApp%20Image%202026-08-15%20at%2016.43.43%20(1).jpeg"
                alt="Ceremony venue preview"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#B3C7DC] text-[#6E8EA9] text-xs font-sans uppercase tracking-wider font-semibold">
                  Ceremony & CanapÃ©s
                </span>
                <span className="text-[#6E8EA9] font-serif font-medium text-lg">12:30 PM</span>
              </div>

              <h3 className="text-2xl font-serif text-[#223A5E] flex items-center gap-2">
                <Sun className="w-6 h-6 text-[#6E8EA9]" />
                {WEDDING_DETAILS.venues.ceremony.name}
              </h3>

              <p className="text-[#223A5E] text-sm font-sans font-light leading-relaxed">
                {WEDDING_DETAILS.venues.ceremony.details}
              </p>

              <div className="flex items-start gap-2 text-[#6E8EA9] text-sm font-sans pt-2">
                <MapPin className="w-5 h-5 text-[#6E8EA9] shrink-0 mt-0.5" />
                <span>{WEDDING_DETAILS.venues.ceremony.address}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#B3C7DC] flex items-center justify-between font-sans">
              <span className="text-xs text-[#8EA8C4] italic">Outdoors on beach lawn</span>
              <a
                href={WEDDING_DETAILS.venues.ceremony.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#6E8EA9] text-[#6E8EA9] hover:bg-[#223A5E] hover:text-white text-xs font-semibold uppercase tracking-wider transition-all"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Reception Venue */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white/90 rounded-2xl p-6 sm:p-8 border border-[#B3C7DC] shadow-sm flex flex-col justify-between"
          >
            <div className="relative rounded-xl overflow-hidden aspect-video mb-5 border border-[#B3C7DC]">
              <img
                src="/WhatsApp%20Image%202026-08-15%20at%2016.43.43%20(2).jpeg"
                alt="Reception venue preview"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#B3C7DC] text-[#6E8EA9] text-xs font-sans uppercase tracking-wider font-semibold">
                  Wedding Reception
                </span>
                <span className="text-[#6E8EA9] font-serif font-medium text-lg">15:30 PM</span>
              </div>

              <h3 className="text-2xl font-serif text-[#223A5E] flex items-center gap-2">
                <Building2 className="w-6 h-6 text-[#6E8EA9]" />
                {WEDDING_DETAILS.venues.reception.name}
              </h3>

              <p className="text-[#223A5E] text-sm font-sans font-light leading-relaxed">
                {WEDDING_DETAILS.venues.reception.details}
              </p>

              <div className="flex items-start gap-2 text-[#6E8EA9] text-sm font-sans pt-2">
                <MapPin className="w-5 h-5 text-[#6E8EA9] shrink-0 mt-0.5" />
                <span>{WEDDING_DETAILS.venues.reception.address}</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#B3C7DC] flex items-center justify-between font-sans">
              <span className="text-xs text-[#8EA8C4] italic">Indoors in main hall</span>
              <a
                href={WEDDING_DETAILS.venues.reception.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#6E8EA9] text-[#6E8EA9] hover:bg-[#223A5E] hover:text-white text-xs font-semibold uppercase tracking-wider transition-all"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Day Timeline Cards */}
        <div className="mb-16">
          <h3 className="text-3xl font-serif text-[#223A5E] text-center mb-8">
            Day Timeline
          </h3>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline central bar */}
            <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#B3C7DC] transform -translate-x-1/2" />

            <div className="space-y-6">
              {DAY_TIMELINE.map((event, idx) => (
                <motion.div
                  key={event.time}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex flex-col sm:flex-row items-center ${
                    idx % 2 === 0 ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  <div className="w-full sm:w-1/2 p-2">
                    <div className="bg-white/90 border border-[#B3C7DC] rounded-xl p-5 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[#6E8EA9] font-serif font-bold text-lg">
                          {event.time}
                        </span>
                        <span className="text-[10px] text-[#8EA8C4] uppercase tracking-widest font-sans font-semibold">
                          {event.location}
                        </span>
                      </div>
                      <h4 className="text-lg font-serif text-[#223A5E] font-medium mb-1">
                        {event.title}
                      </h4>
                      <p className="text-xs text-[#6E8EA9] font-sans leading-relaxed font-light">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Timeline Badge center */}
                  <div className="my-2 sm:my-0 z-10 w-9 h-9 rounded-full bg-[#6E8EA9] text-[#FFFFFF] border-4 border-[#F4F6FA] flex items-center justify-center font-sans font-bold text-xs shadow-sm">
                    {idx + 1}
                  </div>

                  <div className="hidden sm:block w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Dress Code & Venue Policy Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Dress Code Box */}
          <div className="bg-white/80 rounded-2xl p-6 border border-[#B3C7DC] flex items-start space-x-4 shadow-sm">
            <div className="p-3 rounded-xl bg-[#FFFFFF] text-[#6E8EA9] shrink-0">
              <Shirt className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-serif text-[#223A5E] font-medium">Dress Code</h4>
              <p className="text-xs uppercase tracking-widest font-sans font-semibold text-[#6E8EA9]">
                {WEDDING_DETAILS.dressCode.title}
              </p>
              <p className="text-xs text-[#223A5E] font-sans leading-relaxed pt-1">
                <strong className="text-[#223A5E]">Ceremony:</strong> {WEDDING_DETAILS.dressCode.ceremony}<br />
                <strong className="text-[#223A5E]">Reception:</strong> {WEDDING_DETAILS.dressCode.reception}<br />
                {WEDDING_DETAILS.dressCode.advice}
              </p>
            </div>
          </div>

          {/* Strict Venue Policy Callout Notice */}
          <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#B3C7DC] flex items-start space-x-4 shadow-sm">
            <div className="p-3 rounded-xl bg-[#F4F6FA]/80 text-[#223A5E] shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h4 className="text-xl font-serif text-[#223A5E] font-medium">
                Important Venue Policy
              </h4>
              <p className="text-xs font-sans text-[#223A5E] leading-relaxed">
                "{WEDDING_DETAILS.rulesNotice}"
              </p>
              <p className="text-[11px] font-sans text-[#8EA8C4] italic pt-1">
                Thank you for your cooperation in helping us comply with venue rules!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

