import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, Phone, Mail, Award, Calendar, Clock, DollarSign, ArrowRight, User, CheckCircle, Upload, ShieldCheck, ChevronRight } from 'lucide-react';
import { LAWYERS } from '../data';
import { Lawyer, Appointment } from '../types';

interface LawyerProfilesProps {
  initialPracticeAreaFilter?: string;
  onBookingSuccess: (appt: Appointment) => void;
}

export default function LawyerProfiles({ initialPracticeAreaFilter = '', onBookingSuccess }: LawyerProfilesProps) {
  const [selectedPracticeArea, setSelectedPracticeArea] = useState(initialPracticeAreaFilter);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [bookingLawyer, setBookingLawyer] = useState<Lawyer | null>(null);

  // Booking Form States
  const [bookingStep, setBookingStep] = useState(1);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-07-15');
  const [bookingTime, setBookingTime] = useState('11:00');
  const [legalDescription, setLegalDescription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<Array<{ name: string; size: string; content: string }>>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Extract unique locations and practice areas
  const locations = Array.from(new Set(LAWYERS.map((l) => l.location.split(',').pop()?.trim())));
  const allPracticeAreas = Array.from(new Set(LAWYERS.flatMap((l) => l.practiceAreas)));

  // Filter lawyers
  const filteredLawyers = LAWYERS.filter((l) => {
    const matchArea = selectedPracticeArea ? l.practiceAreas.includes(selectedPracticeArea) : true;
    const matchLocation = selectedLocation ? l.location.toLowerCase().includes(selectedLocation.toLowerCase()) : true;
    return matchArea && matchLocation;
  });

  // Handle mock file upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newFile = {
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        content: `[Attached PDF: ${file.name}]`
      };
      setUploadedFiles([...uploadedFiles, newFile]);
    }
  };

  // Submit Booking to Backend
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientPhone || !clientEmail || !bookingDate || !bookingTime || !bookingLawyer) {
      setErrorMsg('Please complete all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lawyerId: bookingLawyer.id,
          lawyerName: bookingLawyer.name,
          clientName,
          clientPhone,
          clientEmail,
          dateTime: `${bookingDate}T${bookingTime}`,
          practiceArea: bookingLawyer.practiceAreas[0] || 'General Law',
          description: legalDescription,
          documents: uploadedFiles
        })
      });

      if (!response.ok) {
        throw new Error('Failed to save booking. Please try again.');
      }

      const bookedAppt = await response.json();
      setIsSubmitting(false);
      setBookingStep(3); // Go to success step!
      
      // Notify parent after delay or let success state stay
      setTimeout(() => {
        onBookingSuccess(bookedAppt);
        // Reset states
        setBookingLawyer(null);
        setBookingStep(1);
        setClientName('');
        setClientPhone('');
        setClientEmail('');
        setLegalDescription('');
        setUploadedFiles([]);
      }, 3000);

    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Something went wrong.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Search Filter Header */}
      <div className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-sans font-semibold text-white tracking-tight flex items-center gap-2">
            <Award className="text-[#C4A053]" />
            <span>Verified Advocates & Legal Advisers</span>
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Connect directly with high-standing Advocates of High Courts and Supreme Court of Pakistan.
          </p>
        </div>

        {/* Dropdowns */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={selectedPracticeArea}
            onChange={(e) => setSelectedPracticeArea(e.target.value)}
            className="px-3 py-2 bg-[#04110E] text-white border border-white/10 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:border-[#C4A053]"
          >
            <option value="" className="bg-[#04110E] text-white">All Practices Areas</option>
            {allPracticeAreas.map((area, idx) => (
              <option key={idx} value={area} className="bg-[#04110E] text-white">{area}</option>
            ))}
          </select>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="px-3 py-2 bg-[#04110E] text-white border border-white/10 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:border-[#C4A053]"
          >
            <option value="" className="bg-[#04110E] text-white">All Locations (Cities)</option>
            {locations.map((loc, idx) => (
              <option key={idx} value={loc} className="bg-[#04110E] text-white">{loc}</option>
            ))}
          </select>

          {(selectedPracticeArea || selectedLocation) && (
            <button
              onClick={() => { setSelectedPracticeArea(''); setSelectedLocation(''); }}
              className="text-xs text-red-400 hover:text-red-300 font-medium"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLawyers.map((lawyer) => (
          <div
            key={lawyer.id}
            className="bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 overflow-hidden shadow-lg hover:shadow-[#C4A053]/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Upper portion */}
            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={lawyer.photo}
                  alt={lawyer.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-full object-cover border border-white/10 shadow-sm"
                />
                <div>
                  <h3 className="font-semibold text-white leading-snug">{lawyer.name}</h3>
                  <p className="text-xs text-slate-400 font-medium mt-0.5">{lawyer.title}</p>
                  <p className="text-[11px] text-[#C4A053] font-mono font-bold mt-1 bg-white/5 border border-white/10 px-2 py-0.5 rounded inline-block">
                    {lawyer.court}
                  </p>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-white/5 text-center text-xs font-sans">
                <div>
                  <p className="text-slate-400 text-[10px] uppercase font-mono">Experience</p>
                  <p className="font-semibold text-white mt-0.5">{lawyer.experience} Years</p>
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] uppercase font-mono">Rating</p>
                  <p className="font-semibold text-white mt-0.5 flex items-center justify-center gap-0.5">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span>{lawyer.rating}</span>
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] uppercase font-mono">Consult Fee</p>
                  <p className="font-semibold text-[#C4A053] mt-0.5">PKR {lawyer.consultationFee.toLocaleString()}</p>
                </div>
              </div>

              {/* Bio & Details */}
              <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                {lawyer.bio}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {lawyer.practiceAreas.map((area, idx) => (
                  <span key={idx} className="bg-white/5 text-slate-300 text-[10px] font-medium px-2 py-0.5 rounded-full border border-white/10">
                    {area}
                  </span>
                ))}
              </div>

              {/* Location & Language details */}
              <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-white/5">
                <p className="flex items-start gap-1.5 leading-snug">
                  <MapPin size={13} className="text-[#C4A053] shrink-0 mt-0.5" />
                  <span>{lawyer.location}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <User size={13} className="text-slate-400" />
                  <span>Languages: {lawyer.languages.join(', ')}</span>
                </p>
              </div>
            </div>

            {/* Lower button panel */}
            <div className="bg-white/5 p-4 border-t border-white/10 flex items-center justify-between gap-2">
              <span className="text-[10px] text-slate-400 font-mono">Next Available Slot: Today</span>
              <button
                onClick={() => { setBookingLawyer(lawyer); setBookingStep(1); }}
                className="bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-md flex items-center gap-1 hover:scale-[1.02]"
              >
                <span>Book Slot</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
        {filteredLawyers.length === 0 && (
          <div className="col-span-full py-16 text-center text-slate-400 text-sm">
            No advocates found matching your exact search criteria. Try choosing another city or practice.
          </div>
        )}
      </div>

      {/* Appointment Booking Modal Simulation */}
      {bookingLawyer && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-[#04110E] backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl max-w-lg w-full border border-white/10"
          >
            {/* Modal Header */}
            <div className="bg-white/5 p-6 text-white border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img
                  src={bookingLawyer.photo}
                  alt={bookingLawyer.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-[#C4A053]/40"
                />
                <div>
                  <h3 className="font-semibold text-lg">{bookingLawyer.name}</h3>
                  <p className="text-xs text-emerald-300">Schedule Appointment • Advocate Supreme Court</p>
                </div>
              </div>
              <button
                onClick={() => setBookingLawyer(null)}
                className="text-slate-300 hover:text-white font-mono text-xl focus:outline-none"
              >
                ✕
              </button>
            </div>

            {/* Step Indicators */}
            <div className="bg-white/5 px-6 py-3 border-b border-white/10 flex items-center justify-between text-xs font-mono text-slate-300">
              <span className={bookingStep === 1 ? 'text-[#C4A053] font-bold' : ''}>1. Schedule Details</span>
              <ChevronRight size={12} className="text-slate-400" />
              <span className={bookingStep === 2 ? 'text-[#C4A053] font-bold' : ''}>2. Client Information</span>
              <ChevronRight size={12} className="text-slate-400" />
              <span className={bookingStep === 3 ? 'text-emerald-400 font-bold' : ''}>3. Confirmed</span>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {bookingStep === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#C4A053] font-mono flex items-center gap-1">
                        <Calendar size={13} className="text-[#C4A053]" />
                        <span>Date</span>
                      </label>
                      <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#C4A053] font-mono flex items-center gap-1">
                        <Clock size={13} className="text-[#C4A053]" />
                        <span>Slot Time</span>
                      </label>
                      <select
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full p-2.5 bg-[#04110E] text-white border border-white/10 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-[#C4A053]"
                      >
                        <option value="09:00" className="bg-[#04110E] text-white">09:00 AM</option>
                        <option value="11:00" className="bg-[#04110E] text-white">11:00 AM</option>
                        <option value="14:30" className="bg-[#04110E] text-white">02:30 PM</option>
                        <option value="16:00" className="bg-[#04110E] text-white">04:00 PM</option>
                        <option value="18:30" className="bg-[#04110E] text-white">06:30 PM</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#C4A053] font-mono">Practice Area Specific</label>
                    <input
                      type="text"
                      disabled
                      value={bookingLawyer.practiceAreas[0]}
                      className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-slate-300 font-semibold"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#C4A053] font-mono">Legal Narrative / Case Summary</label>
                    <textarea
                      rows={3}
                      placeholder="Please summarize your dispute, litigation history, and specific relief sought..."
                      value={legalDescription}
                      onChange={(e) => setLegalDescription(e.target.value)}
                      className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10 resize-none"
                    />
                  </div>

                  {/* Consultation Fee Notice */}
                  <div className="bg-white/5 border border-white/10 p-4 rounded-[2rem] flex items-center justify-between text-xs text-emerald-400">
                    <span className="font-sans font-medium text-slate-300">Verified Consultation Fee:</span>
                    <span className="font-bold text-sm text-[#C4A053]">PKR {bookingLawyer.consultationFee.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={() => setBookingStep(2)}
                    className="w-full bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 hover:scale-[1.02]"
                  >
                    <span>Proceed to Client Details</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}

              {bookingStep === 2 && (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#C4A053] font-mono">Your Full Legal Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Muhammad Irtaza"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#C4A053] font-mono">Mobile Number (WhatsApp)</label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. 0300-1234567"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-[#C4A053] font-mono">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. client@example.pk"
                        value={clientEmail}
                        onChange={(e) => setClientEmail(e.target.value)}
                        className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
                      />
                    </div>
                  </div>

                  {/* Document Upload section */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-[#C4A053] font-mono">Attach Case Files (e.g. FIR Copy, Rent Deed)</label>
                    <div className="border border-dashed border-white/20 rounded-[2rem] p-4 flex flex-col items-center justify-center bg-white/5 hover:bg-white/10 transition-all cursor-pointer relative">
                      <Upload className="text-slate-400 w-5 h-5 mb-1" />
                      <span className="text-[10px] text-slate-300 font-medium">Click to select PDF or Image</span>
                      <input
                        type="file"
                        accept=".pdf,.png,.jpg,.jpeg"
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                    </div>
                    {uploadedFiles.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1.5">
                        {uploadedFiles.map((f, idx) => (
                          <span key={idx} className="bg-white/10 text-emerald-400 text-[9px] px-2 py-0.5 rounded-full border border-white/10 font-mono">
                            {f.name} ({f.size})
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {errorMsg && (
                    <p className="text-[11px] text-red-500 text-center font-medium">{errorMsg}</p>
                  )}

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setBookingStep(1)}
                      className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 py-3 rounded-xl text-xs font-bold transition-all"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-2 bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md hover:scale-[1.02]"
                    >
                      {isSubmitting ? (
                        <span>Validating Slot...</span>
                      ) : (
                        <>
                          <ShieldCheck size={14} className="text-slate-950" />
                          <span>Confirm & Book Appointment</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {bookingStep === 3 && (
                <div className="py-8 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-4 bg-white/5 border border-white/10 text-[#C4A053] rounded-full animate-bounce">
                    <CheckCircle className="w-12 h-12" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-white text-lg">Appointment Submitted Successfully!</h3>
                    <p className="text-sm text-slate-300">
                      Your consultation with <strong>{bookingLawyer.name}</strong> is temporarily reserved.
                    </p>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto pt-2">
                      Redirecting you to the Consultation Desk to initiate secure lawyer chat and view mock meeting details...
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
