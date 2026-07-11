import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Scale, Shield, Landmark, Award, BookOpen, Bot, Terminal, Menu, X, ArrowRight, ShieldCheck, HeartHandshake, Phone, Star, CheckCircle, HelpCircle } from 'lucide-react';
import PracticeAreas from './components/PracticeAreas';
import LawyerProfiles from './components/LawyerProfiles';
import ConsultationDesk from './components/ConsultationDesk';
import LegalResources from './components/LegalResources';
import AIHub from './components/AIHub';
import DeveloperConsole from './components/DeveloperConsole';
import LeadGeneration from './components/LeadGeneration';
import { Appointment } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'practice_areas' | 'lawyers' | 'consultations' | 'resources' | 'ai' | 'console'>('home');
  const [selectedPracticeAreaId, setSelectedPracticeAreaId] = useState('');
  const [activeAppointmentId, setActiveAppointmentId] = useState('');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [serverActive, setServerActive] = useState(false);

  // Check if our custom Express backend is active
  useEffect(() => {
    fetch('/api/health')
      .then((res) => {
        if (res.ok) setServerActive(true);
      })
      .catch(() => setServerActive(false));
  }, []);

  const handleBookingSuccess = (appt: Appointment) => {
    setActiveAppointmentId(appt.id);
    setActiveTab('consultations');
  };

  const selectPracticeAreaFilter = (areaId: string) => {
    // Map practice area id to corresponding exact string for matching lawyers
    const areaNameMap: Record<string, string> = {
      'criminal': 'Criminal Law',
      'family': 'Family Law',
      'civil': 'Civil Law',
      'property': 'Property Law',
      'corporate': 'Corporate & Business Law',
      'tax': 'Tax Law',
      'immigration': 'Immigration Law',
      'cybercrime': 'Cyber Crime Law',
      'banking': 'Banking Law',
      'employment': 'Employment & Labor Law',
      'consumer': 'Consumer Protection',
      'intellectual': 'Intellectual Property'
    };
    setSelectedPracticeAreaId(areaNameMap[areaId] || '');
    setActiveTab('lawyers');
  };

  const handleAIMatchLawyer = (lawyerId: string) => {
    setActiveTab('lawyers');
  };

  return (
    <div className="min-h-screen text-slate-100 font-sans flex flex-col justify-between relative">
      {/* Top Professional Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#04110E]/60 backdrop-blur-xl border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Logo Brand Block */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
            <div className="p-2 bg-white/5 text-[#C4A053] border border-white/10 rounded-xl shadow-md">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-sans font-bold text-lg text-white tracking-tight leading-none flex items-center gap-1.5">
                <span>PakLegal</span>
                <span className="text-xs bg-[#C4A053]/15 text-[#C4A053] border border-[#C4A053]/25 px-2 py-0.5 rounded-full font-mono font-medium">Platform</span>
              </h1>
              <p className="text-[10px] text-slate-400 font-medium tracking-wide mt-0.5 uppercase">Pakistan Legal Services</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 text-xs font-semibold">
            {[
              { id: 'home', label: 'Home', icon: Landmark },
              { id: 'practice_areas', label: 'Practice Specialties', icon: Shield },
              { id: 'lawyers', label: 'Advocates Directory', icon: Award },
              { id: 'consultations', label: 'Consultation Desk', icon: HeartHandshake },
              { id: 'resources', label: 'Legal Library & Sandbox', icon: BookOpen },
              { id: 'ai', label: 'AI Advisory Hub', icon: Bot },
            ].map((link) => {
              const Icon = link.icon;
              const isSelected = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setActiveTab(link.id as any)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl transition-all duration-200 ${
                    isSelected
                      ? 'bg-white/10 text-white border-b-2 border-[#C4A053]/80 shadow-inner'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={14} className={isSelected ? 'text-[#C4A053]' : 'text-slate-400'} />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Developer Console trigger link */}
            <button
              onClick={() => setActiveTab('console')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-bold border transition-all ${
                activeTab === 'console'
                  ? 'bg-[#0b130e] text-[#C4A053] border-[#1e3428]'
                  : 'bg-white/5 text-slate-300 border-white/10 hover:text-white hover:bg-white/10'
              }`}
            >
              <Terminal size={13} />
              <span>Dev Console</span>
            </button>

            <button
              onClick={() => { setSelectedPracticeAreaId(''); setActiveTab('lawyers'); }}
              className="bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 hover:scale-[1.02] text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md"
            >
              Book Consultation
            </button>
          </div>

          {/* Mobile Menu Toggle button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="lg:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
          >
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {showMobileMenu && (
          <div className="lg:hidden bg-[#04110E]/95 backdrop-blur-xl border-b border-white/10 px-4 pt-2 pb-4 space-y-1 shadow-inner">
            {[
              { id: 'home', label: 'Home', icon: Landmark },
              { id: 'practice_areas', label: 'Practice Specialties', icon: Shield },
              { id: 'lawyers', label: 'Advocates Directory', icon: Award },
              { id: 'consultations', label: 'Consultation Desk', icon: HeartHandshake },
              { id: 'resources', label: 'Legal Library & Sandbox', icon: BookOpen },
              { id: 'ai', label: 'AI Advisory Hub', icon: Bot },
              { id: 'console', label: 'Technical Console', icon: Terminal },
            ].map((link) => {
              const Icon = link.icon;
              const isSelected = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => { setActiveTab(link.id as any); setShowMobileMenu(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-left transition-all ${
                    isSelected
                      ? 'bg-white/10 text-white font-bold border-l-2 border-[#C4A053]'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon size={16} className={isSelected ? 'text-[#C4A053]' : 'text-slate-400'} />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Primary Workspace Stage */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {activeTab === 'home' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-16"
          >
            {/* Elegant Hero Slogan with display typography */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs font-mono font-bold text-[#C4A053] bg-white/5 px-3 py-1.5 rounded-full border border-white/10 uppercase tracking-wider inline-block">
                  ● Certified Legal Practitioners • Pakistan Jurisdiction
                </span>
                
                <h2 className="text-4xl md:text-5xl font-sans font-bold text-white tracking-tight leading-tight">
                  Professional <span className="text-[#C4A053]">Legal Representation</span> Built on Trust & Integrity.
                </h2>
                
                <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-2xl font-sans">
                  Connecting local individuals, business enterprises, and Overseas Pakistanis with top qualified Advocates of 
                  High Courts and the Supreme Court. Manage bookings, secure contract files, and leverage state-of-the-art AI legal diagnostics.
                </p>

                <div className="flex flex-wrap gap-3.5 pt-2">
                  <button
                    onClick={() => setActiveTab('lawyers')}
                    className="bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-md flex items-center gap-1.5 hover:scale-[1.02]"
                  >
                    <span>Consult Verified Advocates</span>
                    <ArrowRight size={14} className="text-slate-950" />
                  </button>
                  
                  <button
                    onClick={() => setActiveTab('ai')}
                    className="bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 text-xs font-bold px-6 py-3 rounded-xl transition-all shadow-sm flex items-center gap-1.5"
                  >
                    <Bot size={14} className="text-[#C4A053]" />
                    <span>Test AI Legal Assistant</span>
                  </button>
                </div>
              </div>

              {/* Success Metrics visual card (Right) */}
              <div className="lg:col-span-5 bg-white/5 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 shadow-2xl space-y-6 relative overflow-hidden">
                <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-[#C4A053]/10 blur-3xl"></div>
                
                <div className="space-y-1 border-b border-white/10 pb-4">
                  <h3 className="font-sans font-semibold text-[#C4A053]">Platform Performance Analytics</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Consolidated data updated: July 2026</p>
                </div>

                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <span className="block text-2xl font-bold text-white font-sans">5,000+</span>
                    <span className="text-[11px] text-slate-400 font-medium">Consultations Completed</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-white font-sans">98.4%</span>
                    <span className="text-[11px] text-slate-400 font-medium">Litigation Success Rate</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-white font-sans">150+</span>
                    <span className="text-[11px] text-slate-400 font-medium">Verified Court Advocates</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold text-[#C4A053] font-mono flex items-center gap-1">
                      <span>Active</span>
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">AI Grounding Core Engine</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 text-[10px] text-emerald-300 font-mono flex items-center gap-1.5 justify-center bg-emerald-950/20 py-2.5 rounded-xl border border-emerald-900/20">
                  <ShieldCheck size={12} className="text-[#C4A053]" />
                  <span>ALL ENVELOPE DATA IS AES-256 ENCRYPTED</span>
                </div>
              </div>
            </div>

            {/* Specialties Preview Banner */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <div>
                  <h3 className="text-xl font-semibold text-white tracking-tight">Practice Core Specialties</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Explore general procedures and litigation under Pakistani codes</p>
                </div>
                <button
                  onClick={() => setActiveTab('practice_areas')}
                  className="text-xs font-semibold text-[#C4A053] hover:text-[#b08e45] hover:underline flex items-center gap-1"
                >
                  <span>View All 12 Specialties</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { title: 'Criminal Defense', code: 'CrPC 1898 & PPC 1860', desc: 'Pre-arrest & Post-arrest bail applications, trial representations, and high court appeals.', tab: 'criminal' },
                  { title: 'Family Arbitration', code: 'MFLO 1961', desc: 'Divorce (Khula), child custody guardianship petitions, and dower (Haq-e-Mehr) recovery.', tab: 'family' },
                  { title: 'FBR Tax litigation', code: 'Tax Ordinance 2001', desc: 'Filing income tax returns, NTN registration, and response before Commissioner Appeals.', tab: 'tax' },
                  { title: 'Cyber Harassment', code: 'PECA 2016', desc: 'Filing complaints before FIA Cyber Crime wing and online safety injunctions.', tab: 'cybercrime' }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 backdrop-blur-md p-5 rounded-[2rem] border border-white/10 shadow-lg flex flex-col justify-between space-y-3 cursor-pointer hover:bg-white/10 hover:border-white/20 hover:scale-[1.02] transition-all"
                    onClick={() => setActiveTab('practice_areas')}
                  >
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono font-bold text-[#C4A053] uppercase">{item.code}</span>
                      <h4 className="font-semibold text-sm text-white">{item.title}</h4>
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{item.desc}</p>
                    </div>
                    <span className="text-[10px] text-[#C4A053] font-semibold flex items-center gap-0.5 pt-1">
                      <span>Explore</span>
                      <ArrowRight size={10} />
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials block */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-white tracking-tight">Client Testimonials & Feedback</h3>
                <p className="text-xs text-slate-400 mt-0.5">Real client experiences with our verified Advocate panel</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { author: 'Suleman K. (Karachi)', comment: 'Barrister Zahid Jamil was exceptional. He helped our tech business register with SECP and handled corporate tax notices beautifully.', rating: 5 },
                  { author: 'Sadia Malik (Rawalpindi)', comment: 'Sidra Qureshi is a savior for family disputes. She guided me through a child custody suit with absolute empathy and courtroom rigor.', rating: 5 },
                  { author: 'Bilal Chaudhry (Islamabad)', comment: 'Secured pre-arrest bail under PECA with Mian Ali Ashfaq. His command over FIA procedural rules is unmatched.', rating: 5 }
                ].map((test, idx) => (
                  <div key={idx} className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg space-y-3 flex flex-col justify-between">
                     <div className="space-y-2">
                      <div className="flex gap-0.5">
                        {Array.from({ length: test.rating }).map((_, rIdx) => (
                          <Star key={rIdx} size={12} className="text-[#C4A053] fill-[#C4A053]" />
                        ))}
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed italic">"{test.comment}"</p>
                    </div>
                    <p className="text-xs font-semibold text-[#C4A053] font-sans border-t border-white/10 pt-3">{test.author}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* FAQs block */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-white tracking-tight">Frequently Asked Questions</h3>
                <p className="text-xs text-slate-400 mt-0.5">Typical queries regarding litigation, booking fees, and case management</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { q: 'Is my document uploaded completely secure?', a: 'Yes. All client attachments are locked inside a sandboxed cloud container. Only you and your verified assigned Advocate have decryption access.' },
                  { q: 'How do I pay my consultation fee?', a: 'We support instant local Pakistani payment wallets (JazzCash, EasyPaisa) as well as global debit cards via Stripe sandbox integration.' },
                  { q: 'Can I change my booked consultation date?', a: 'Yes. You can contact your Advocate via our built-in Secure Chat inside the Consultation Desk to reschedule free of charge.' },
                  { q: 'Is the AI assistant legally binding?', a: 'No. The AI Advisory chatbot is strictly informational and designed to explain statutory guidelines (like PECA 2016 or PPC). It is not a formal substitute for a qualified lawyer.' }
                ].map((faq, idx) => (
                  <div key={idx} className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg space-y-2">
                    <h4 className="font-bold text-xs text-white flex items-center gap-1.5">
                      <HelpCircle size={14} className="text-[#C4A053]" />
                      <span>{faq.q}</span>
                    </h4>
                    <p className="text-xs text-slate-300 leading-relaxed pl-5">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Integrated Marketing Leagen Box */}
            <LeadGeneration />
          </motion.div>
        )}

        {activeTab === 'practice_areas' && (
          <PracticeAreas onSelectPracticeArea={selectPracticeAreaFilter} />
        )}

        {activeTab === 'lawyers' && (
          <LawyerProfiles
            initialPracticeAreaFilter={selectedPracticeAreaId}
            onBookingSuccess={handleBookingSuccess}
          />
        )}

        {activeTab === 'consultations' && (
          <ConsultationDesk activeAppointmentId={activeAppointmentId} />
        )}

        {activeTab === 'resources' && (
          <LegalResources />
        )}

        {activeTab === 'ai' && (
          <AIHub onSelectLawyer={handleAIMatchLawyer} />
        )}

        {activeTab === 'console' && (
          <DeveloperConsole />
        )}
      </main>

      {/* Primary Footer Block */}
      <footer className="bg-[#030c0a]/90 text-white border-t border-white/10 pt-12 pb-6 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 border-b border-white/10 pb-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-[#C4A053]/15 text-[#C4A053] rounded-lg border border-[#C4A053]/20">
                <Scale size={18} />
              </div>
              <span className="font-sans font-bold text-base tracking-tight text-white">PakLegal Platform</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Certified Legal Practitioners & Digital Advisory Suite designed exclusively for Pakistan. Securing litigation 
              access for local citizens, corporate groups, and Overseas Pakistanis.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-xs text-white uppercase tracking-wider font-mono">Service Pages</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button onClick={() => setActiveTab('practice_areas')} className="hover:text-white transition-colors">Litigation Practices</button></li>
              <li><button onClick={() => setActiveTab('lawyers')} className="hover:text-white transition-colors">Verified Advocates</button></li>
              <li><button onClick={() => setActiveTab('consultations')} className="hover:text-white transition-colors">Consultation Workspace</button></li>
              <li><button onClick={() => setActiveTab('resources')} className="hover:text-white transition-colors">Document Blueprints</button></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="font-semibold text-xs text-white uppercase tracking-wider font-mono">Contact Coordinates</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-sans">
              <li>Advocate Chambers: Clifton Blk 4, Karachi</li>
              <li>Civil Chambers: Gulberg III, Lahore</li>
              <li>High Court Chambers: Sect F-7/2, Islamabad</li>
              <li>Hotline Support: +92 300 1234567</li>
            </ul>
          </div>

          {/* Regulatory Info */}
          <div className="space-y-3">
            <h4 className="font-semibold text-xs text-white uppercase tracking-wider font-mono">Compliance & Grounding</h4>
            <ul className="space-y-2 text-xs text-slate-400 font-sans">
              <li className="flex items-center gap-1.5">
                <CheckCircle size={12} className="text-[#C4A053]" />
                <span>Pakistan Bar Council Verified</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle size={12} className="text-[#C4A053]" />
                <span>SECP corporate compliance</span>
              </li>
              <li className="flex items-center gap-1.5">
                <CheckCircle size={12} className="text-[#C4A053]" />
                <span>FBR registered tax filer</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Lower footer copyright */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2026 PakLegal Platform. All Rights Reserved. Designed for Pakistan Jurisdiction.</p>
          <div className="flex gap-4">
            <button onClick={() => setActiveTab('console')} className="hover:text-white flex items-center gap-1 font-mono text-[11px] transition-colors">
              <Terminal size={12} />
              <span>Developer console & Sitemap</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
