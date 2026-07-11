import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, HeartHandshake, Scale, Home, Briefcase, Coins, PlaneTakeoff, Globe, Landmark, Users, ShoppingCart, Lightbulb, Search, BookOpen, Languages } from 'lucide-react';
import { PRACTICE_AREAS } from '../data';
import { PracticeAreaDetail } from '../types';

interface PracticeAreasProps {
  onSelectPracticeArea: (areaId: string) => void;
}

export default function PracticeAreas({ onSelectPracticeArea }: PracticeAreasProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState<PracticeAreaDetail | null>(null);
  const [language, setLanguage] = useState<'en' | 'ur'>('en');

  // Map icon names to Lucide icon components
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield': return <Shield className="w-5 h-5" />;
      case 'HeartHandshake': return <HeartHandshake className="w-5 h-5" />;
      case 'Scale': return <Scale className="w-5 h-5" />;
      case 'Home': return <Home className="w-5 h-5" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5" />;
      case 'Coins': return <Coins className="w-5 h-5" />;
      case 'PlaneTakeoff': return <PlaneTakeoff className="w-5 h-5" />;
      case 'Globe': return <Globe className="w-5 h-5" />;
      case 'Landmark': return <Landmark className="w-5 h-5" />;
      case 'Users': return <Users className="w-5 h-5" />;
      case 'ShoppingCart': return <ShoppingCart className="w-5 h-5" />;
      case 'Lightbulb': return <Lightbulb className="w-5 h-5" />;
      default: return <Scale className="w-5 h-5" />;
    }
  };

  const filteredAreas = PRACTICE_AREAS.filter((area) => {
    const q = searchQuery.toLowerCase();
    return (
      area.name.toLowerCase().includes(q) ||
      area.urduName.toLowerCase().includes(q) ||
      area.description.toLowerCase().includes(q) ||
      area.urduDescription.includes(q)
    );
  });

  return (
    <div className="space-y-8">
      {/* Search & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg">
        <div>
          <h2 className="text-2xl font-sans font-semibold text-white tracking-tight flex items-center gap-2">
            <Scale className="text-[#C4A053]" />
            <span>Practice Areas & Specialized Tribunals</span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Search across Pakistan's 12 major legal domains with detailed litigation and court procedures.
          </p>
        </div>

        {/* Global English / Urdu Toggle */}
        <div className="flex items-center gap-3 bg-white/5 p-1.5 rounded-xl border border-white/10 self-start md:self-auto">
          <button
            onClick={() => setLanguage('en')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              language === 'en'
                ? 'bg-white/10 text-white shadow-sm border border-white/10'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Languages size={14} />
            <span>English</span>
          </button>
          <button
            onClick={() => setLanguage('ur')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all font-sans ${
              language === 'ur'
                ? 'bg-[#C4A053] text-slate-950 shadow-sm font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Languages size={14} />
            <span>اردو (Urdu)</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Practice Areas List Card */}
        <div className="lg:col-span-1 bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg space-y-4 max-h-[600px] overflow-y-auto">
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder={language === 'en' ? "Search practice area or code..." : "موضوع یا قانون تلاش کریں..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
            />
          </div>

          <div className="space-y-2">
            {filteredAreas.map((area) => {
              const isSelected = selectedArea?.id === area.id;
              return (
                <button
                  key={area.id}
                  onClick={() => setSelectedArea(area)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-start gap-3.5 ${
                    isSelected
                      ? 'bg-white/15 border-[#C4A053]/50 ring-1 ring-[#C4A053]/30'
                      : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-[#C4A053] text-slate-950' : 'bg-white/5 text-slate-300'}`}>
                    {getIcon(area.icon)}
                  </div>
                  <div className="space-y-0.5">
                    <h3 className={`font-semibold text-sm ${isSelected ? 'text-[#C4A053] font-bold' : 'text-white'}`}>
                      {language === 'en' ? area.name : area.urduName}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-1">
                      {language === 'en' ? area.description : area.urduDescription}
                    </p>
                  </div>
                </button>
              );
            })}
            {filteredAreas.length === 0 && (
              <p className="text-center py-8 text-xs text-slate-400">
                {language === 'en' ? 'No practice areas found.' : 'کوئی شعبہ نہیں ملا۔'}
              </p>
            )}
          </div>
        </div>

        {/* Practice Area Detail Content */}
        <div className="lg:col-span-2 space-y-6">
          {selectedArea ? (
            <motion.div
              key={selectedArea.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 shadow-lg space-y-6"
            >
              {/* Detail Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/5 text-[#C4A053] border border-white/10 rounded-2xl">
                    {getIcon(selectedArea.icon)}
                  </div>
                  <div>
                    <span className="text-xs font-mono font-medium text-[#C4A053] uppercase tracking-wider bg-white/5 px-2 py-0.5 rounded border border-white/10">
                      Pakistan Legal Statutes
                    </span>
                    <h3 className="text-2xl font-semibold text-white mt-1">
                      {language === 'en' ? selectedArea.name : selectedArea.urduName}
                    </h3>
                  </div>
                </div>
                <button
                  onClick={() => onSelectPracticeArea(selectedArea.id)}
                  className="bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 text-xs font-medium px-4 py-2.5 rounded-xl transition-all self-start sm:self-auto shadow-md hover:scale-[1.02] font-bold"
                >
                  {language === 'en' ? 'Find Qualified Lawyers' : 'ماہر وکلاء تلاش کریں'}
                </button>
              </div>

              {/* Core Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-slate-400 tracking-wider font-bold">
                  {language === 'en' ? 'Overview' : 'عمومی جائزہ'}
                </h4>
                <p className="text-slate-200 leading-relaxed text-sm">
                  {language === 'en' ? selectedArea.description : selectedArea.urduDescription}
                </p>
              </div>

              {/* Detailed Procedures */}
              <div className="space-y-3 bg-white/5 p-6 rounded-[2rem] border border-white/10">
                <h4 className="text-xs font-mono uppercase text-[#C4A053] tracking-wider font-bold flex items-center gap-1.5">
                  <BookOpen size={14} />
                  <span>{language === 'en' ? 'Typical Litigation & Court Actions' : 'عدالتی کارروائی اور قانونی چارہ جوئی'}</span>
                </h4>
                <ul className="space-y-3">
                  {(language === 'en' ? selectedArea.details : selectedArea.urduDetails).map((detail, index) => (
                    <li key={index} className="flex gap-2.5 text-xs text-slate-300 font-sans leading-relaxed">
                      <span className="text-[#C4A053] font-bold mt-0.5">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 text-[11px] text-slate-400 flex flex-wrap gap-x-6 gap-y-2">
                <span>
                  <strong>Jurisdiction:</strong> Federal/District Courts of Pakistan
                </span>
                <span>
                  <strong>Filing Fee:</strong> Minimal Court Fees (Subject to Claim Value)
                </span>
                <span>
                  <strong>Average Resolution Timeline:</strong> 3 - 18 Months
                </span>
              </div>
            </motion.div>
          ) : (
            <div className="bg-white/5 backdrop-blur-md p-12 rounded-[2rem] border border-white/10 shadow-lg flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
              <div className="p-4 bg-white/5 text-[#C4A053] border border-white/10 rounded-full">
                <Scale className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-white text-lg">
                  {language === 'en' ? 'Select a Practice Specialty' : 'کسی شعبہ کا انتخاب کریں'}
                </h3>
                <p className="text-sm text-slate-300 max-w-sm">
                  {language === 'en'
                    ? 'Click on any practice area in the left directory list to view its complete Pakistani laws, litigation procedures, and legal steps.'
                    : 'بائیں جانب موجود ڈائریکٹری سے کسی بھی شعبہ پر کلک کر کے اس کے متعلق تفصیلی قوانین اور عدالتی مراحل دیکھیں۔'}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedArea(PRACTICE_AREAS[0])}
                  className="bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs px-4 py-2 rounded-xl transition-all"
                >
                  {language === 'en' ? 'Load Criminal Law' : 'فوجداری قوانین لوڈ کریں'}
                </button>
                <button
                  onClick={() => setSelectedArea(PRACTICE_AREAS[1])}
                  className="bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 hover:scale-[1.02] text-xs px-4 py-2 rounded-xl transition-all font-bold"
                >
                  {language === 'en' ? 'Load Family Law' : 'عائلی قوانین لوڈ کریں'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
