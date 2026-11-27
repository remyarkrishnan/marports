import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Camera, ChevronRight } from 'lucide-react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import RegistrationModal from '../Components/RegistrationModal';
import GallerySection from '../Components/GallerySection';

export default function Gallery({
  galleryImages = [],
  menuLabels = {},
}) {
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [modalType, setModalType] = useState('delegate');

  const handleOpenRegister = (type = 'delegate') => {
    setModalType(type);
    setRegisterModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#0A1E3F] font-sans antialiased selection:bg-[#D9A441] selection:text-[#0A1E3F]">
      <Head>
        <title>Summit Gallery | MARPORTS GLOBAL 2027</title>
        <meta
          name="description"
          content="Explore official photos from MARPORTS GLOBAL conferences, keynotes, award ceremonies, and executive networking sessions."
        />
      </Head>

      {/* Navigation */}
      <Navbar onOpenRegister={handleOpenRegister} menuLabels={menuLabels} />

      {/* Hero Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-[#0A1E3F] via-[#0E2A54] to-[#0A1E3F] text-white relative overflow-hidden">
        {/* Background Ambient Glows */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#0E4B75]/40 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#D9A441]/15 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-[1480px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-white/60 mb-6 font-medium">
            <Link href="/" className="hover:text-[#F0D9A0] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-white/40" />
            <span className="text-[#F0D9A0]">Summit Gallery</span>
          </div>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#D9A441] bg-[#D9A441]/15 px-3.5 py-1.5 rounded-full border border-[#D9A441]/30 mb-4">
              <Camera className="w-3.5 h-3.5" />
              OFFICIAL EVENT PHOTOS
            </span>
            <h1 className="font-serif-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight">
              Summit Photo Gallery
            </h1>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed">
              Moments of excellence, executive keynotes, award presentations, and leadership interactions from MARPORTS GLOBAL.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <GallerySection images={galleryImages} />

      {/* Footer */}
      <Footer onOpenRegister={handleOpenRegister} />

      {/* Registration Modal */}
      <RegistrationModal
        isOpen={registerModalOpen}
        onClose={() => setRegisterModalOpen(false)}
        defaultType={modalType}
      />
    </div>
  );
}
