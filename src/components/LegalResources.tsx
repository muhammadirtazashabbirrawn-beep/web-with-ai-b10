import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, BookOpen, Download, FileText, CheckCircle, ArrowRight, Printer, Sparkles, HelpCircle } from 'lucide-react';
import { LEGAL_ARTICLES, DOCUMENT_TEMPLATES } from '../data';
import { DocumentTemplate, LegalArticle } from '../types';

export default function LegalResources() {
  const [activeTab, setActiveTab] = useState<'articles' | 'templates'>('articles');
  
  // Articles state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<LegalArticle | null>(LEGAL_ARTICLES[0]);

  // Document templates state
  const [selectedTemplate, setSelectedTemplate] = useState<DocumentTemplate | null>(DOCUMENT_TEMPLATES[0]);
  const [templateFieldValues, setTemplateFieldValues] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    DOCUMENT_TEMPLATES[0].fields.forEach(f => {
      initial[f.key] = f.defaultValue;
    });
    return initial;
  });

  const handleTemplateChange = (template: DocumentTemplate) => {
    setSelectedTemplate(template);
    const initial: Record<string, string> = {};
    template.fields.forEach(f => {
      initial[f.key] = f.defaultValue;
    });
    setTemplateFieldValues(initial);
  };

  const handleFieldValueChange = (key: string, value: string) => {
    setTemplateFieldValues({
      ...templateFieldValues,
      [key]: value
    });
  };

  // Compile template text with dynamic values
  const compiledDocumentText = selectedTemplate
    ? selectedTemplate.templateText.replace(/\[(.*?)\]/g, (match, key) => {
        if (key === 'date') return new Date().toLocaleDateString();
        return templateFieldValues[key] || match;
      })
    : '';

  // Handle download document as text file
  const triggerDownloadDocument = () => {
    if (!selectedTemplate) return;
    const element = document.createElement('a');
    const file = new Blob([compiledDocumentText], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `${selectedTemplate.id}_stamped_draft.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  // Handle printing
  const triggerPrintDocument = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`<pre style="font-family: monospace; padding: 40px; font-size: 14px; line-height: 1.6;">${compiledDocumentText}</pre>`);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const filteredArticles = LEGAL_ARTICLES.filter(art => {
    const q = searchQuery.toLowerCase();
    return (
      art.title.toLowerCase().includes(q) ||
      art.category.toLowerCase().includes(q) ||
      art.summary.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8">
      {/* Knowledge Hub Header */}
      <div className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-sans font-semibold text-white tracking-tight flex items-center gap-2">
            <BookOpen className="text-[#C4A053]" />
            <span>Legal Resource Hub & Document Sandbox</span>
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Browse educational articles, read court procedures, and generate customized legal contract blueprints in real-time.
          </p>
        </div>

        {/* Local Tab Selector */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 text-xs font-semibold self-start md:self-auto">
          <button
            onClick={() => setActiveTab('articles')}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === 'articles'
                ? 'bg-[#C4A053] text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Legal Articles & Guides
          </button>
          <button
            onClick={() => setActiveTab('templates')}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === 'templates'
                ? 'bg-[#C4A053] text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Document Sandbox & Templates
          </button>
        </div>
      </div>

      {activeTab === 'articles' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Article sidebar index list */}
          <div className="lg:col-span-1 bg-white/5 backdrop-blur-md p-5 rounded-[2rem] border border-white/10 shadow-lg space-y-4 max-h-[600px] overflow-y-auto">
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search articles & statutory acts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053]"
              />
            </div>

            <div className="space-y-2">
              {filteredArticles.map((art) => {
                const isSelected = selectedArticle?.id === art.id;
                return (
                  <button
                    key={art.id}
                    onClick={() => setSelectedArticle(art)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col gap-1 ${
                      isSelected
                        ? 'bg-white/15 border-[#C4A053]/50 ring-1 ring-[#C4A053]/30'
                        : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <span className="text-[9px] font-mono font-bold text-[#C4A053] uppercase">{art.category}</span>
                    <h4 className="font-semibold text-xs text-white leading-snug">{art.title}</h4>
                    <p className="text-[10px] text-slate-400 line-clamp-1">{art.summary}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Article detailed display screen */}
          <div className="lg:col-span-2">
            {selectedArticle ? (
              <motion.div
                key={selectedArticle.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 shadow-lg space-y-6"
              >
                {/* Heading */}
                <div className="border-b border-white/10 pb-5 space-y-2">
                  <span className="text-xs font-mono font-medium text-[#C4A053] bg-white/5 border border-white/10 px-3 py-1 rounded">
                    Category: {selectedArticle.category}
                  </span>
                  <h3 className="text-2xl font-semibold text-white pt-2">{selectedArticle.title}</h3>
                  {selectedArticle.urduTitle && (
                    <h4 className="text-lg font-semibold text-emerald-400 text-right font-sans pt-1">
                      {selectedArticle.urduTitle}
                    </h4>
                  )}
                </div>

                {/* Statutory references info box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#04110E]/40 p-4 rounded-2xl border border-white/10 text-xs">
                  <div>
                    <span className="font-mono font-bold text-slate-400 block uppercase text-[9px]">Applicable Statutes</span>
                    <span className="font-medium text-slate-200">{selectedArticle.relevantLaw || 'Statutes listed inside text'}</span>
                  </div>
                  <div>
                    <span className="font-mono font-bold text-slate-400 block uppercase text-[9px]">Filing Court Procedure</span>
                    <span className="font-medium text-slate-200">{selectedArticle.courtProcedure || 'N/A'}</span>
                  </div>
                </div>

                {/* Main Markdown / Text Body */}
                <div className="prose prose-emerald prose-sm max-w-none text-slate-200 space-y-4 font-sans text-sm leading-relaxed">
                  {selectedArticle.content.split('\n\n').map((para, pIdx) => {
                    if (para.startsWith('###')) {
                      return <h4 key={pIdx} className="text-base font-bold text-[#C4A053] pt-2">{para.replace('###', '')}</h4>;
                    }
                    if (para.startsWith('-')) {
                      return (
                        <ul key={pIdx} className="list-disc list-inside space-y-1.5 pl-2 text-xs text-slate-300">
                          {para.split('\n').map((li, lIdx) => (
                            <li key={lIdx}>{li.replace('-', '').trim()}</li>
                          ))}
                        </ul>
                      );
                    }
                    return <p key={pIdx}>{para}</p>;
                  })}

                  {/* Urdu Translation Display */}
                  {selectedArticle.urduContent && (
                    <div className="bg-white/5 p-6 rounded-[2rem] border-t border-dashed border-white/10 pt-6 mt-8 space-y-4 text-right">
                      <span className="text-xs font-mono text-[#C4A053] font-bold bg-white/5 border border-white/10 px-2 py-0.5 rounded">رہنمائی برائے مقامی شہری (Urdu Guide)</span>
                      {selectedArticle.urduContent.split('\n\n').map((para, pIdx) => {
                        if (para.startsWith('###')) {
                          return <h4 key={pIdx} className="text-base font-bold text-[#C4A053] pt-2">{para.replace('###', '')}</h4>;
                        }
                        if (para.startsWith('1۔') || para.startsWith('2۔') || para.startsWith('3۔') || para.startsWith('4۔')) {
                          return <p key={pIdx} className="text-xs text-slate-200 font-sans leading-relaxed">{para}</p>;
                        }
                        return <p key={pIdx} className="text-xs text-slate-200 font-sans leading-relaxed">{para}</p>;
                      })}
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <p className="text-center text-slate-400 text-sm py-12">Choose an article to review details.</p>
            )}
          </div>
        </div>
      )}

      {activeTab === 'templates' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Template forms selection and inputs (Left) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg space-y-4">
              <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">1. SELECT AGREEMENT DESIGN</h3>
              <div className="flex gap-2.5">
                {DOCUMENT_TEMPLATES.map((temp) => (
                  <button
                    key={temp.id}
                    onClick={() => handleTemplateChange(temp)}
                    className={`flex-1 p-3.5 rounded-xl border transition-all text-xs text-left font-sans ${
                      selectedTemplate?.id === temp.id
                        ? 'bg-white/15 border-[#C4A053]/50 ring-1 ring-[#C4A053]/30 font-bold text-[#C4A053]'
                        : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10 text-slate-300'
                    }`}
                  >
                    {temp.title}
                  </button>
                ))}
              </div>
            </div>

            {selectedTemplate && (
              <div className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg space-y-4">
                <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">2. FILL DRAFT FIELDS</h3>
                <div className="space-y-3">
                  {selectedTemplate.fields.map((field) => (
                    <div key={field.key} className="space-y-1">
                      <label className="text-[10px] font-semibold text-[#C4A053] font-mono uppercase tracking-wide">{field.label}</label>
                      <input
                        type="text"
                        placeholder={field.placeholder}
                        value={templateFieldValues[field.key] || ''}
                        onChange={(e) => handleFieldValueChange(field.key, e.target.value)}
                        className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10 transition-all font-sans"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Interactive Live Preview Sandbox (Right) */}
          <div className="lg:col-span-3 space-y-4 flex flex-col">
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg flex-1 flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">3. REAL-TIME CONTRACT SANDBOX</h4>
                </div>
                <div className="flex gap-2 text-xs">
                  <button
                    onClick={triggerPrintDocument}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 hover:bg-white/10 text-slate-200 rounded-lg transition-all font-medium border border-white/10"
                  >
                    <Printer size={13} />
                    <span>Print</span>
                  </button>
                  <button
                    onClick={triggerDownloadDocument}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 rounded-lg transition-all font-bold shadow-md hover:scale-[1.02]"
                  >
                    <Download size={13} className="text-slate-950" />
                    <span>Download Draft</span>
                  </button>
                </div>
              </div>

              {/* Stamped paper paper-like background */}
              <div className="bg-[#121c17] p-8 rounded-[2rem] border border-white/10 shadow-inner font-mono text-xs text-slate-200 leading-relaxed overflow-y-auto max-h-[500px] select-text">
                {/* Government Stamp Duty banner */}
                <div className="border-4 border-double border-emerald-500/20 p-3 mb-6 text-center space-y-0.5 bg-emerald-950/20">
                  <h5 className="font-bold text-[10px] tracking-widest text-emerald-400 uppercase">GOVERNMENT OF PAKISTAN</h5>
                  <p className="text-[8px] text-slate-300 uppercase tracking-widest">E-STAMP SHEET DUTY VALUE: PKR 100</p>
                </div>

                <pre className="whitespace-pre-wrap font-mono font-medium text-slate-200 text-[11px] leading-relaxed">
                  {compiledDocumentText}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
