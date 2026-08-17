import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Leaf, ChefHat, Sparkles } from 'lucide-react';
import { MENU_OPTIONS, WEDDING_DETAILS } from '../data/weddingData';

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...MENU_OPTIONS.map((c) => c.category)];

  const filteredMenu = activeCategory === 'All'
    ? MENU_OPTIONS
    : MENU_OPTIONS.filter((c) => c.category === activeCategory);

  return (
    <section id="menu" className="py-20 bg-[#f5f2ed] text-[#4a4a40] relative border-t border-[#e0d7c6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-white border border-[#e0d7c6] text-[#5A5A40] text-xs font-sans uppercase tracking-widest font-semibold shadow-sm">
            <ChefHat className="w-4 h-4" />
            <span>Catering & Banquet Menu</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-serif text-[#2d2d2a]">
            Wedding Banquet Menu
          </h2>
          <p className="text-[#6b6b5b] font-serif italic text-base sm:text-lg">
            A delicious multi-course feast prepared for our guests at Salt Rock.
          </p>
        </div>

        {/* Featured Photo Banner */}
        <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden border border-[#e0d7c6] shadow-sm mb-10 aspect-[16/9] sm:aspect-[21/9]">
          <img
            src="/src/assets/wedding/WhatsApp%20Image%202026-08-15%20at%2016.43.44.jpeg"
            alt="Wedding celebration moments"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 font-sans">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-widest uppercase transition-all ${
                activeCategory === cat
                  ? 'bg-[#5A5A40] text-[#f5f5f0] font-semibold shadow-sm'
                  : 'bg-white border border-[#e0d7c6] text-[#4a4a40] hover:text-[#2d2d2a] hover:border-[#8b8b7a]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="space-y-12 max-w-5xl mx-auto">
          {filteredMenu.map((group) => (
            <div key={group.category} className="space-y-6">
              <div className="flex items-center space-x-4">
                <h3 className="text-2xl font-serif text-[#2d2d2a] font-medium">
                  {group.category}
                </h3>
                <div className="flex-1 h-px bg-[#e0d7c6]" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.items.map((item) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-white/90 border border-[#e0d7c6] rounded-2xl p-6 transition-all flex flex-col justify-between shadow-sm group hover:border-[#8b8b7a]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="text-lg font-serif text-[#2d2d2a] font-medium group-hover:text-[#5A5A40] transition-colors">
                          {item.name}
                        </h4>
                        <div className="flex items-center space-x-1 shrink-0">
                          {item.isVegetarian && (
                            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-[#f0f4ee] border border-emerald-300 text-emerald-800 text-[10px] uppercase font-sans font-medium">
                              <Leaf className="w-3 h-3" />
                              <span>Vegetarian</span>
                            </span>
                          )}
                          {item.isVegan && (
                            <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-[10px] uppercase font-sans font-medium">
                              <span>Vegan</span>
                            </span>
                          )}
                        </div>
                      </div>

                      {item.description && (
                        <p className="text-xs text-[#6b6b5b] font-sans font-light leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Dietary Information Banner */}
        <div className="mt-16 bg-white rounded-2xl p-6 sm:p-8 border border-[#e0d7c6] max-w-2xl mx-auto text-center space-y-3 shadow-sm font-sans">
          <Sparkles className="w-6 h-6 text-[#5A5A40] mx-auto" />
          <h3 className="text-2xl font-serif text-[#2d2d2a]">Dietary Requirements</h3>
          <p className="text-xs text-[#6b6b5b] font-light max-w-md mx-auto leading-relaxed">
            All dietary requirements, allergies, and vegetarian/vegan preferences will be catered for directly by the venue culinary team.
          </p>
        </div>
      </div>
    </section>
  );
};

