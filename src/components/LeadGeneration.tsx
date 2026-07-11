import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, HelpCircle, CheckCircle, Smartphone, Send, ShieldCheck, X } from 'lucide-react';

export default function LeadGeneration() {
  const [showExitIntent, setShowExitIntent] = useState(false);
  const [freeConsultationName, setFreeConsultationName] = useState('');
  const [freeConsultationPhone, setFreeConsultationPhone] = useState('');
  const [freeConsultationText, setFreeConsultationText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Trigger exit intent once on mouse leaving screen top
  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 50) {
        const dismissed = localStorage.getItem('exit_dismissed');
        if (!dismissed) {
          setShowExitIntent(true);
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const handleDismissExit = () => {
    setShowExitIntent(false);
    localStorage.setItem('exit_dismissed', 'true');
  };

  const handleFreeEvaluationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!freeConsultationName || !freeConsultationPhone || !freeConsultationText) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: freeConsultationName,
          phone: freeConsultationPhone,
          message: freeConsultationText,
          subject: 'Free Legal Case Evaluation Inquiry',
          practiceArea: 'General Advice'
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        setTimeout(() => {
          setIsSuccess(false);
          setFreeConsultationName('');
          setFreeConsultationPhone('');
          setFreeConsultationText('');
          setShowExitIntent(false);
          localStorage.setItem('exit_dismissed', 'true');
        }, 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail })
      });

      if (response.ok) {
        setNewsletterSuccess(true);
        setNewsletterEmail('');
        setTimeout(() => setNewsletterSuccess(false), 4000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Newsletter Signup & Contact Support Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Newsletter form block */}
        <div className="bg-white/5 backdrop-blur-md text-white p-8 rounded-[2rem] border border-white/10 flex flex-col justify-between space-y-4 shadow-lg relative overflow-hidden">
          {/* Subtle gold accent vector circle background */}
          <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#C4A053]/10 blur-xl"></div>
          
          <div className="space-y-2 relative z-10">
            <span className="text-[10px] font-mono text-[#C4A053] font-bold uppercase tracking-wider bg-white/5 px-2.5 py-1 rounded border border-white/10 inline-block">
              PakLegal Monthly Dispatch
            </span>
            <h4 className="text-xl font-sans font-semibold">Stay Informed on Pakistani Legal Updates</h4>
            <p className="text-xs text-slate-300 leading-relaxed font-sans max-w-sm">
              Subscribe to receive summaries of newly passed Supreme Court judgments, FBR tax filer deadlines, and NADRA verification procedural changes.
            </p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="flex gap-2 relative z-10 pt-2">
            <input
              type="email"
              required
              placeholder="Your email (e.g. advocate@gmail.com)"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
            />
            <button
              type="submit"
              className="bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shadow-md hover:scale-[1.02]"
            >
              Subscribe
            </button>
          </form>

          {newsletterSuccess && (
            <p className="text-[10px] text-emerald-300 font-medium flex items-center gap-1">
              <CheckCircle size={12} />
              <span>Email subscribed successfully! Welcome to PakLegal Alerts.</span>
            </p>
          )}
        </div>

        {/* WhatsApp & Phone Consultation direct connections */}
        <div className="bg-white/5 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 shadow-lg flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-[#C4A053] font-bold uppercase tracking-wider bg-white/5 px-2.5 py-1 rounded border border-white/10 inline-block">
              Immediate Assistance Channels
            </span>
            <h4 className="text-xl font-sans font-semibold text-white">Need Immediate Advice?</h4>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Connect directly with our 24/7 legal coordination center on WhatsApp. Ideal for urgent pre-arrest bail queries or immediate cyber harassment containment steps.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              rel="noreferrer"
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-2 hover:scale-[1.02]"
            >
              <Smartphone size={15} />
              <span>Direct WhatsApp Chat</span>
            </a>
            
            <a
              href="tel:+923001234567"
              className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 p-3.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Phone size={14} className="text-slate-400" />
              <span>Call +92 300 1234567</span>
            </a>
          </div>
        </div>
      </div>

      {/* Exit Intent Dialog Simulation */}
      <AnimatePresence>
        {showExitIntent && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#04110E] backdrop-blur-xl rounded-[2rem] overflow-hidden shadow-2xl max-w-md w-full border border-white/10 relative"
            >
              {/* Close Button */}
              <button
                onClick={handleDismissExit}
                className="absolute top-4 right-4 text-slate-400 hover:text-white font-mono text-lg focus:outline-none"
              >
                ✕
              </button>

              <div className="bg-white/5 p-6 text-white text-center space-y-1 border-b border-white/5">
                <h3 className="font-semibold text-lg">Before You Leave...</h3>
                <p className="text-xs text-[#C4A053]">Get a Free 10-Second Legal Assessment</p>
              </div>

              <form onSubmit={handleFreeEvaluationSubmit} className="p-6 space-y-4">
                {isSuccess ? (
                  <div className="py-6 text-center space-y-3">
                    <div className="p-3 bg-white/5 text-emerald-400 rounded-full w-12 h-12 mx-auto flex items-center justify-center border border-white/10">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Inquiry Logged Successfully!</h4>
                      <p className="text-xs text-slate-400 pt-1">
                        Our litigation coordinators will contact you shortly on WhatsApp.
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <p className="text-xs text-slate-300 leading-normal text-center">
                      Fill out your contact credentials below, and our panel Advocates will evaluate your dispute details and contact you via WhatsApp with a solid action plan.
                    </p>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-[#C4A053] font-mono">Your Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Muhammad Irtaza"
                          value={freeConsultationName}
                          onChange={(e) => setFreeConsultationName(e.target.value)}
                          className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-[#C4A053] font-mono">WhatsApp Number</label>
                        <input
                          type="tel"
                          required
                          placeholder="e.g. 0300-1234567"
                          value={freeConsultationPhone}
                          onChange={(e) => setFreeConsultationPhone(e.target.value)}
                          className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-[#C4A053] font-mono">Legal Problem / relief sought</label>
                        <textarea
                          rows={3}
                          required
                          placeholder="Explain your issue (e.g. Property boundary encroachment, FBR tax penalty notice, etc.)"
                          value={freeConsultationText}
                          onChange={(e) => setFreeConsultationText(e.target.value)}
                          className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10 resize-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm hover:scale-[1.02]"
                    >
                      <ShieldCheck size={14} className="text-slate-950" />
                      <span>{isSubmitting ? 'Submitting Evaluation...' : 'Submit Evaluation Request'}</span>
                    </button>
                  </>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
