import React, { useState, useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { X, Sparkles, Check, Ticket, User, Building, Mail, Phone, Briefcase } from 'lucide-react';

export default function RegistrationModal({ isOpen, onClose, initialType = 'delegate', defaultType }) {
  const [successMsg, setSuccessMsg] = useState(null);

  const initialTab = defaultType || initialType || 'delegate';

  const { data, setData, post, processing, errors, reset } = useForm({
    type: initialTab,
    full_name: '',
    email: '',
    phone: '',
    organization: '',
    designation: '',
    industry: 'Maritime & Port Logistics',
    pass_tier: initialTab === 'sponsor' ? 'Sponsor Portfolio' : initialTab === 'awards' ? 'Awards Nomination' : 'VIP Executive Pass',
    message: '',
  });

  useEffect(() => {
    if (isOpen) {
      const active = defaultType || initialType || 'delegate';
      setData((prev) => ({
        ...prev,
        type: active,
        pass_tier: active === 'sponsor' ? 'Sponsor Portfolio' : active === 'awards' ? 'Awards Nomination' : 'VIP Executive Pass',
      }));
    }
  }, [isOpen, defaultType, initialType]);

  const handleTabChange = (newType) => {
    let defaultTier = 'VIP Executive Pass';
    if (newType === 'sponsor') {
      defaultTier = 'Sponsor Portfolio';
    } else if (newType === 'awards') {
      defaultTier = 'Awards Nomination';
    }

    setData((prev) => ({
      ...prev,
      type: newType,
      pass_tier: defaultTier,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    post('/register', {
      onSuccess: () => {
        setSuccessMsg('Your registration for MARPORTS GLOBAL 2027 has been confirmed!');
        try {
          confetti({
            particleCount: 120,
            spread: 80,
            origin: { y: 0.6 },
            colors: ['#D9A441', '#F0D9A0', '#0A1E3F', '#0E4B75'],
          });
        } catch (err) {
          console.log('Confetti burst');
        }
      },
    });
  };

  const handleClose = () => {
    reset();
    setSuccessMsg(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-xl bg-[#0A1E3F] border-2 border-[#D9A441]/60 rounded-3xl p-6 sm:p-8 text-white shadow-2xl overflow-hidden z-10 max-h-[92vh] overflow-y-auto"
          >
            {/* Top Gold Accent Strip */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#D9A441] via-[#F0D9A0] to-[#D9A441]" />

            <button
              onClick={handleClose}
              className="absolute top-5 right-5 p-2 text-white/60 hover:text-white rounded-full bg-white/5 hover:bg-white/10"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {successMsg ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-5"
              >
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D9A441] to-[#0E4B75] p-1 mx-auto shadow-2xl">
                  <div className="w-full h-full bg-[#0A1E3F] rounded-full flex items-center justify-center">
                    <Check className="w-10 h-10 text-[#F0D9A0]" />
                  </div>
                </div>

                <h3 className="font-serif-heading text-2xl font-bold text-[#F0D9A0]">
                  Pass Reservation Confirmed!
                </h3>

                <p className="text-sm text-white/80 max-w-md mx-auto leading-relaxed">
                  Thank you for registering for <span className="text-[#D9A441] font-bold">MARPORTS GLOBAL 2027</span>. A confirmation receipt and calendar invitation have been issued to <span className="underline">{data.email}</span>.
                </p>

                <div className="bg-[#05142B] p-4 rounded-2xl border border-[#D9A441]/30 text-left text-xs space-y-2">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-white/60">Delegate Name:</span>
                    <span className="font-bold text-white">{data.full_name}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-white/60">Work Email:</span>
                    <span className="font-bold text-white">{data.email}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-white/60">Phone Number:</span>
                    <span className="font-bold text-[#F0D9A0]">{data.phone}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-white/60">Organization:</span>
                    <span className="font-bold text-white">{data.organization}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-white/60">Designation:</span>
                    <span className="font-bold text-white">{data.designation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Pass / Category:</span>
                    <span className="font-bold text-[#F0D9A0]">{data.pass_tier}</span>
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#D9A441] to-[#F0D9A0] text-[#0A1E3F] font-bold text-xs uppercase tracking-wider shadow-lg"
                >
                  Done & Close Window
                </button>
              </motion.div>
            ) : (
              <div>
                <div className="mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0E4B75] text-[#F0D9A0] text-[10px] font-bold uppercase tracking-widest border border-[#D9A441]/30">
                    <Sparkles className="w-3 h-3 text-[#D9A441]" />
                    CHENNAI 2027 DELEGATE PORTAL
                  </span>
                  <h2 className="font-serif-heading text-2xl sm:text-3xl font-extrabold text-white mt-2">
                    {data.type === 'sponsor'
                      ? 'Sponsorship & Partner Inquiry'
                      : data.type === 'awards'
                      ? 'Excellence Awards Nomination'
                      : 'Register for MARPORTS 2027'}
                  </h2>
                  <p className="text-xs text-white/70 mt-1">
                    {data.type === 'sponsor'
                      ? 'Partner with global maritime decision-makers. All fields are mandatory.'
                      : data.type === 'awards'
                      ? 'Nominate outstanding achievements in maritime and ports. All fields are mandatory.'
                      : 'Reserve your delegate place at Taj Coromandel, Chennai. All fields are mandatory.'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Registration Type Select (3 Tabs) */}
                  <div className="grid grid-cols-3 gap-2 p-1 bg-[#05142B] rounded-xl border border-white/10">
                    <button
                      type="button"
                      onClick={() => handleTabChange('delegate')}
                      className={`py-2 text-xs font-bold rounded-lg transition-colors ${
                        data.type === 'delegate'
                          ? 'bg-[#D9A441] text-[#0A1E3F]'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      Delegate
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTabChange('sponsor')}
                      className={`py-2 text-xs font-bold rounded-lg transition-colors ${
                        data.type === 'sponsor'
                          ? 'bg-[#D9A441] text-[#0A1E3F]'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      Sponsor
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTabChange('awards')}
                      className={`py-2 text-xs font-bold rounded-lg transition-colors ${
                        data.type === 'awards'
                          ? 'bg-[#D9A441] text-[#0A1E3F]'
                          : 'text-white/70 hover:text-white'
                      }`}
                    >
                      Awards
                    </button>
                  </div>

                  {/* Row 1: Full Name & Work Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-white/80 uppercase tracking-wider mb-1">
                        Full Name <span className="text-[#D9A441]">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-white/40 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={data.full_name}
                          onChange={(e) => setData('full_name', e.target.value)}
                          placeholder="Capt. Alexander Vance"
                          className="w-full bg-[#05142B] border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D9A441]"
                        />
                      </div>
                      {errors.full_name && <p className="text-[10px] text-red-400 mt-1">{errors.full_name}</p>}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-white/80 uppercase tracking-wider mb-1">
                        Work Email <span className="text-[#D9A441]">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-white/40 absolute left-3 top-3" />
                        <input
                          type="email"
                          required
                          value={data.email}
                          onChange={(e) => setData('email', e.target.value)}
                          placeholder="alexander@maritime.com"
                          className="w-full bg-[#05142B] border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D9A441]"
                        />
                      </div>
                      {errors.email && <p className="text-[10px] text-red-400 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Row 2: Phone Number & Designation */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-white/80 uppercase tracking-wider mb-1">
                        Phone Number <span className="text-[#D9A441]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-white/40 absolute left-3 top-3" />
                        <input
                          type="tel"
                          required
                          value={data.phone}
                          onChange={(e) => setData('phone', e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full bg-[#05142B] border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D9A441]"
                        />
                      </div>
                      {errors.phone && <p className="text-[10px] text-red-400 mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-white/80 uppercase tracking-wider mb-1">
                        Job Title / Designation <span className="text-[#D9A441]">*</span>
                      </label>
                      <div className="relative">
                        <Briefcase className="w-4 h-4 text-white/40 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={data.designation}
                          onChange={(e) => setData('designation', e.target.value)}
                          placeholder={
                            data.type === 'sponsor'
                              ? 'Head of Partnerships / Director'
                              : data.type === 'awards'
                              ? 'Chief Executive Officer'
                              : 'Operations Director / Manager'
                          }
                          className="w-full bg-[#05142B] border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D9A441]"
                        />
                      </div>
                      {errors.designation && <p className="text-[10px] text-red-400 mt-1">{errors.designation}</p>}
                    </div>
                  </div>

                  {/* Row 3: Organization & Category/Tier */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-white/80 uppercase tracking-wider mb-1">
                        {data.type === 'sponsor'
                          ? 'Company / Organization'
                          : data.type === 'awards'
                          ? 'Nominated Entity / Company'
                          : 'Organization / Port'}{' '}
                        <span className="text-[#D9A441]">*</span>
                      </label>
                      <div className="relative">
                        <Building className="w-4 h-4 text-white/40 absolute left-3 top-3" />
                        <input
                          type="text"
                          required
                          value={data.organization}
                          onChange={(e) => setData('organization', e.target.value)}
                          placeholder={
                            data.type === 'sponsor'
                              ? 'Global Maritime Holdings'
                              : data.type === 'awards'
                              ? 'Chennai Port Authority'
                              : 'Port Logistics Authority'
                          }
                          className="w-full bg-[#05142B] border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#D9A441]"
                        />
                      </div>
                      {errors.organization && <p className="text-[10px] text-red-400 mt-1">{errors.organization}</p>}
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-white/80 uppercase tracking-wider mb-1">
                        {data.type === 'sponsor'
                          ? 'Sponsorship Category'
                          : data.type === 'awards'
                          ? 'Award Nomination Category'
                          : 'Pass Tier Selection'}{' '}
                        <span className="text-[#D9A441]">*</span>
                      </label>
                      <div className="relative">
                        <Ticket className="w-4 h-4 text-white/40 absolute left-3 top-3" />
                        <select
                          required
                          value={data.pass_tier}
                          onChange={(e) => setData('pass_tier', e.target.value)}
                          className="w-full bg-[#05142B] border border-white/15 rounded-xl pl-9 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#D9A441]"
                        >
                          {data.type === 'delegate' && (
                            <>
                              <option value="VIP Executive Pass">VIP Executive Pass (Full Access + Gala Dinner + Lounge)</option>
                              <option value="Standard Summit Pass">Standard Summit Pass (2-Day Access + Exhibition)</option>
                              <option value="Startup Pitch Founder">Startup Pitch Founder (Demo Pod + VC Pitch Access)</option>
                            </>
                          )}
                          {data.type === 'sponsor' && (
                            <>
                              <option value="Sponsor Portfolio">Sponsorship & Exhibition Inquiry (General)</option>
                              <option value="Title Sponsor">Title Sponsor / Principal Partner</option>
                              <option value="Diamond Partner">Diamond Partner</option>
                              <option value="Platinum Partner">Platinum Partner</option>
                              <option value="Gold Sponsor">Gold Sponsor</option>
                              <option value="Strategic Partner">Strategic Partner</option>
                              <option value="Technology Partner">Technology Partner</option>
                              <option value="Exhibition Booth Partner">Exhibition Booth Partner</option>
                            </>
                          )}
                          {data.type === 'awards' && (
                            <>
                              <option value="Awards Nomination">Excellence Awards Candidate Nomination (General)</option>
                              <option value="Maritime Leader of the Year">Maritime Leader of the Year</option>
                              <option value="Port Infrastructure Excellence Award">Port Infrastructure Excellence Award</option>
                              <option value="Green Shipping & Decarbonization Award">Green Shipping & Decarbonization Award</option>
                              <option value="Maritime Digital Transformation Award">Maritime Digital Transformation Award</option>
                              <option value="Supply Chain & Logistics Pioneer Award">Supply Chain & Logistics Pioneer Award</option>
                            </>
                          )}
                        </select>
                      </div>
                      {errors.pass_tier && <p className="text-[10px] text-red-400 mt-1">{errors.pass_tier}</p>}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={processing}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#D9A441] via-[#F0D9A0] to-[#D9A441] text-[#0A1E3F] font-extrabold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 disabled:opacity-50 mt-2"
                  >
                    {processing
                      ? 'Submitting Details...'
                      : data.type === 'sponsor'
                      ? 'Submit Sponsorship Inquiry'
                      : data.type === 'awards'
                      ? 'Submit Award Nomination'
                      : 'Complete Pass Registration'}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
