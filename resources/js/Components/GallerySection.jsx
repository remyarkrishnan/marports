import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Sparkles,
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { resolveAsset } from '../utils/asset';

export default function GallerySection({
  images = [],
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [visibleCount, setVisibleCount] = useState(12);

  const fallbackItems = [
    {
      id: 1,
      title: 'Inaugural Keynote Address - DG Shipping & Dignitaries',
      category: 'Keynote & Panels',
      image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
      caption: 'Inaugural address by senior government officials and maritime captains.',
    },
    {
      id: 2,
      title: 'Excellence Awards Trophy Presentation Gala',
      category: 'Excellence Awards',
      image: 'https://images.unsplash.com/photo-1531058240690-006c446962d8?auto=format&fit=crop&w=800&q=80',
      caption: 'Honoring outstanding shipowners and port authorities on stage.',
    },
    {
      id: 3,
      title: 'Executive Panel on Green Shipping & Alternative Fuels',
      category: 'Keynote & Panels',
      image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
      caption: 'Maritime leaders discussing IMO compliance, green methanol, and hydrogen.',
    },
    {
      id: 4,
      title: 'Senior Leadership Networking & VIP Luncheon',
      category: 'Networking',
      image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=800&q=80',
      caption: 'Port directors and classification society chiefs exchanging strategies.',
    },
    {
      id: 5,
      title: 'Lifetime Achievement Award Conferment',
      category: 'Excellence Awards',
      image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80',
      caption: 'Recognizing decades of transformative service to ocean logistics.',
    },
    {
      id: 6,
      title: 'Smart Port Technology & Digital Twin Exhibition',
      category: 'Networking',
      image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
      caption: 'Industry delegates exploring cutting-edge automated terminal solutions.',
    },
  ];

  const galleryItems = images && images.length > 0
    ? images.map((item, idx) => ({
        id: item.id || idx + 1,
        title: item.title || `MARPORTS GLOBAL Photo ${idx + 1}`,
        category: item.category || 'MARPORTS GLOBAL 2026',
        image: resolveAsset(item.image_path || item.image),
        caption: item.caption || 'Official summit photo from MARPORTS GLOBAL.',
      }))
    : fallbackItems;

  const uniqueCategories = Array.from(
    new Set(galleryItems.map((item) => item.category).filter(Boolean))
  );
  const categories = uniqueCategories.length > 1 ? ['All', ...uniqueCategories] : [];

  const filteredItems =
    activeCategory === 'All' || categories.length === 0
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const displayedItems = filteredItems.slice(0, visibleCount);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
  }, [selectedIndex, filteredItems.length]);

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
  }, [selectedIndex, filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handlePrev, handleNext]);

  // Lock background scroll when lightbox modal is open
  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedIndex]);

  const selectedImage = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden border-t border-gray-200">
      {/* Background accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#D9A441]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#0E4B75]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 relative z-10">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#0E4B75] bg-[#0E4B75]/10 px-4 py-1.5 rounded-full mb-3 border border-[#0E4B75]/20">
            <Camera className="w-3.5 h-3.5 text-[#0E4B75]" />
            SUMMIT GALLERY
          </span>
          <h2 className="font-serif-heading text-3xl sm:text-5xl font-extrabold text-[#0A1E3F] mb-4">
            Moments of Maritime Excellence
          </h2>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Capturing the energy, leadership dialogues, award celebrations, and executive connections that define MARPORTS GLOBAL gatherings.
          </p>
        </ScrollReveal>

        {/* Category Tabs if multiple categories exist */}
        {categories.length > 1 && (
          <ScrollReveal className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setVisibleCount(12);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-[#0A1E3F] text-white font-bold shadow-md scale-105'
                    : 'bg-[#F7F5EF] text-gray-700 hover:bg-gray-200 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </ScrollReveal>
        )}

        {/* Gallery Grid */}
        <div
          className={`grid gap-6 ${
            displayedItems.length === 1
              ? 'grid-cols-1 max-w-lg mx-auto'
              : displayedItems.length === 2
              ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {displayedItems.map((item, idx) => (
            <motion.div
              key={item.id || idx}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl overflow-hidden bg-[#F7F5EF] border border-[#0E4B75]/15 shadow-sm hover:shadow-xl hover:border-[#D9A441] transition-all duration-300 group cursor-pointer"
              onClick={() => setSelectedIndex(idx)}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-900">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1E3F]/85 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="p-2 rounded-full bg-black/60 text-white backdrop-blur-xs flex items-center justify-center">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {item.category && (
                  <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider text-[#0A1E3F] bg-[#F0D9A0] px-2.5 py-1 rounded-md shadow">
                    {item.category}
                  </span>
                )}

                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h4 className="font-serif-heading text-sm sm:text-base font-bold text-white group-hover:text-[#F0D9A0] transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h4>
                  {item.caption && (
                    <p className="text-[11px] text-white/75 mt-1 line-clamp-1">
                      {item.caption}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Load More Button if there are more items */}
        {filteredItems.length > visibleCount && (
          <div className="text-center mt-12">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="px-8 py-3 rounded-xl bg-[#0A1E3F] hover:bg-[#D9A441] text-white hover:text-[#0A1E3F] font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Load More Photos ({filteredItems.length - visibleCount} remaining)</span>
            </button>
          </div>
        )}

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selectedImage && (
            <div
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8"
              onClick={() => setSelectedIndex(null)}
            >
              {/* Overlay Top Bar: Counter & Close Button */}
              <div className="fixed top-0 left-0 right-0 z-[110] p-4 sm:p-6 flex items-center justify-between pointer-events-none">
                <div className="pointer-events-auto bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-white border border-white/20 shadow-xl flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#D9A441] animate-pulse" />
                  <span>
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                </div>

                <button
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close Lightbox"
                  className="pointer-events-auto p-2.5 sm:p-3 rounded-full bg-black/60 hover:bg-[#D9A441] text-white hover:text-[#0A1E3F] transition-all duration-200 shadow-2xl cursor-pointer border border-white/20 backdrop-blur-md flex items-center justify-center group"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110" />
                </button>
              </div>

              {/* Prev Button */}
              {filteredItems.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous Photo"
                  className="fixed left-3 sm:left-6 md:left-8 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full bg-black/70 hover:bg-[#D9A441] text-white hover:text-[#0A1E3F] transition-all duration-200 z-[110] cursor-pointer backdrop-blur-md border border-white/20 shadow-2xl group"
                >
                  <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:-translate-x-0.5" />
                </button>
              )}

              {/* Next Button */}
              {filteredItems.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next Photo"
                  className="fixed right-3 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 p-3 sm:p-3.5 rounded-full bg-black/70 hover:bg-[#D9A441] text-white hover:text-[#0A1E3F] transition-all duration-200 z-[110] cursor-pointer backdrop-blur-md border border-white/20 shadow-2xl group"
                >
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-0.5" />
                </button>
              )}

              {/* Modal Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 15 }}
                transition={{ duration: 0.25 }}
                className="bg-[#0A1E3F] border border-[#D9A441]/40 rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl relative text-white my-auto flex flex-col max-h-[88vh]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Photo Display Container */}
                <div className="relative w-full flex-1 min-h-0 bg-black flex items-center justify-center overflow-hidden p-2">
                  <img
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    className="max-h-[62vh] sm:max-h-[68vh] max-w-full w-auto h-auto object-contain select-none rounded-xl"
                  />
                </div>

                {/* Card Footer Bar */}
                <div className="p-4 sm:p-5 flex items-center justify-between gap-3 bg-[#0A1E3F] border-t border-white/10 shrink-0">
                  <div className="min-w-0 flex-1">
                    {selectedImage.category && (
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#D9A441] block mb-0.5">
                        {selectedImage.category}
                      </span>
                    )}
                    <h3 className="font-serif-heading text-base sm:text-lg font-bold text-white truncate">
                      {selectedImage.title}
                    </h3>
                    {selectedImage.caption && (
                      <p className="text-xs text-white/75 line-clamp-1">
                        {selectedImage.caption}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
