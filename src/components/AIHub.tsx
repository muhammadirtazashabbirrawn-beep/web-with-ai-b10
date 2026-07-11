import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, Sparkles, Send, FileText, Upload, ShieldAlert, ArrowRight, UserCheck, TrendingUp, HelpCircle } from 'lucide-react';

interface AIHubProps {
  onSelectLawyer: (lawyerId: string) => void;
}

export default function AIHub({ onSelectLawyer }: AIHubProps) {
  const [activeTab, setActiveTab] = useState<'assistant' | 'categorizer'>('assistant');

  // AI Assistant Chatbot states
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'model'; content: string }>>([
    {
      role: 'model',
      content: `**Assalam Alaikum!** I am your AI Legal Information Assistant. 

I can assist you with general queries regarding:
1. **Pakistan Penal Code (PPC)** (e.g. bail rules, offenses)
2. **Muslim Family Laws Ordinance** (e.g. Khula, divorce, child custody)
3. **PECA 2016** (e.g. cyber harassment, FIA reporting)
4. **FBR Taxation & Filings**

**DISCLAIMER (اہم انتباہ):** I provide general informational guidance only. This does not constitute formal legal advice or representation. For official action, please consult our verified Advocate directories on the platform.`
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Document Categorizer states
  const [documentText, setDocumentText] = useState('');
  const [categorizing, setCategorizing] = useState(false);
  const [categoryResult, setCategoryResult] = useState<any | null>(null);

  // Send message to Express backend Gemini Chat route
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isTyping) return;

    const userMessage = userInput;
    setUserInput('');
    
    // Append user message
    const updatedHistory = [...chatMessages, { role: 'user' as const, content: userMessage }];
    setChatMessages(updatedHistory);
    setIsTyping(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          history: updatedHistory.slice(1, -1) // Exclude initial prompt and current user message
        })
      });

      if (response.ok) {
        const data = await response.json();
        setChatMessages(prev => [...prev, { role: 'model', content: data.reply }]);
      } else {
        throw new Error('API server failed to respond.');
      }
    } catch (err: any) {
      console.error(err);
      setChatMessages(prev => [...prev, { 
        role: 'model', 
        content: `**Error:** Unable to stream response. This is usually caused if the Express backend lacks a validated \`GEMINI_API_KEY\` secret in the platform environment. Please verify your variables.` 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Submit text to Express backend Gemini Categorizer route
  const handleCategorizeText = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!documentText.trim() || categorizing) return;

    setCategorizing(true);
    setCategoryResult(null);

    try {
      const response = await fetch('/api/gemini/categorize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ docText: documentText })
      });

      if (response.ok) {
        const data = await response.json();
        setCategoryResult(data);
      } else {
        throw new Error('Server returned error status');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCategorizing(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* AI Header */}
      <div className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-sans font-semibold text-white tracking-tight flex items-center gap-2">
            <Bot className="text-[#C4A053]" />
            <span>AI Legal Tech Center & Grounding Engine</span>
          </h2>
          <p className="text-sm text-slate-400 mt-0.5">
            Test Pakistani legal questions or paste complaint drafts for automated, deep-learning statutory recommendations.
          </p>
        </div>

        {/* Local Tab Selector */}
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 text-xs font-semibold self-start md:self-auto">
          <button
            onClick={() => setActiveTab('assistant')}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === 'assistant'
                ? 'bg-[#C4A053] text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            AI Legal Assistant
          </button>
          <button
            onClick={() => setActiveTab('categorizer')}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === 'categorizer'
                ? 'bg-[#C4A053] text-slate-950 font-bold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Smart Case Categorizer
          </button>
        </div>
      </div>

      {activeTab === 'assistant' && (
        <div className="bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 shadow-lg overflow-hidden flex flex-col h-[520px]">
          {/* Chat Panel Title */}
          <div className="bg-white/5 border-b border-white/10 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-white/5 text-[#C4A053] border border-white/10 rounded-xl">
                <Sparkles size={16} />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-white">Chat with Gemini-3.5-flash</h3>
                <p className="text-[10px] text-slate-400 font-mono">Status: Secure Sandbox Tunnel Active</p>
              </div>
            </div>
            <span className="text-[9px] font-mono text-slate-300 bg-white/10 px-2 py-0.5 rounded-full uppercase">Informational Only</span>
          </div>

          {/* Chat log wrapper */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#04110E]/10">
            {chatMessages.map((msg, idx) => {
              const isAI = msg.role === 'model';
              return (
                <div key={idx} className={`flex ${isAI ? 'justify-start' : 'justify-end'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-xs space-y-2 leading-relaxed ${
                    isAI
                      ? 'bg-white/10 text-white border border-white/5 shadow-sm rounded-tl-none font-sans'
                      : 'bg-[#C4A053]/20 border border-[#C4A053]/30 text-white rounded-tr-none'
                  }`}>
                    {/* Render message with line-breaks and basic highlights */}
                    {msg.content.split('\n').map((line, lIdx) => {
                      if (line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.') || line.startsWith('4.')) {
                        return <p key={lIdx} className="pl-2 font-medium text-[#C4A053]">{line}</p>;
                      }
                      if (line.startsWith('**DISCLAIMER') || line.startsWith('**اہم انتباہ')) {
                        return (
                          <div key={lIdx} className="bg-white/5 border border-white/10 text-[#C4A053] p-3 rounded-xl flex gap-2 items-start mt-2">
                            <ShieldAlert size={14} className="shrink-0 mt-0.5 text-[#C4A053]" />
                            <span className="text-[10px] leading-snug">{line.replace(/\*\*/g, '')}</span>
                          </div>
                        );
                      }
                      return <p key={lIdx}>{line}</p>;
                    })}
                  </div>
                </div>
              );
            })}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none px-4 py-3 text-xs flex items-center gap-2 text-slate-300 shadow-sm">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></span>
                    <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-300"></span>
                  </div>
                  <span>AI Advocate is researching legal sections...</span>
                </div>
              </div>
            )}
          </div>

          {/* Input Chat form */}
          <form onSubmit={handleSendChat} className="bg-white/5 border-t border-white/10 p-4 flex gap-3">
            <input
              type="text"
              placeholder="Ask anything (e.g., 'What is the procedure of filing pre-arrest bail in Lahore High Court?')"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className="flex-1 px-4 py-3 bg-[#04110E]/30 border border-white/10 text-white rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-[#04110E]/50 transition-all"
            />
            <button
              type="submit"
              disabled={isTyping || !userInput.trim()}
              className="bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 px-5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 disabled:opacity-50 hover:scale-[1.02]"
            >
              <Send size={12} />
              <span>Ask</span>
            </button>
          </form>
        </div>
      )}

      {activeTab === 'categorizer' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Narrative input card (Left) */}
          <div className="lg:col-span-2 space-y-4 flex flex-col justify-between">
            <div className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-semibold text-white text-sm">Upload Legal Query narrative</h3>
                <p className="text-xs text-slate-400 leading-normal">
                  Paste the contents of a legal notice, generic police FIR complaint, or draft agreement. 
                  Our system calls Gemini to parse the narrative, extract litigation urgency, and matches it with dedicated Advocates.
                </p>
              </div>

              <form onSubmit={handleCategorizeText} className="space-y-4 pt-4 flex-1 flex flex-col justify-between">
                <textarea
                  rows={8}
                  placeholder="Paste legal issue narrative or police FIR transcript here (e.g., 'My ex-spouse is refusing child custody and dower payment in Rawalpindi...' or 'I received a blackmail notice on WhatsApp...')"
                  value={documentText}
                  onChange={(e) => setDocumentText(e.target.value)}
                  className="w-full p-3.5 bg-white/5 border border-white/10 rounded-2xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10 transition-all font-sans flex-1 resize-none mb-3"
                />

                <button
                  type="submit"
                  disabled={categorizing || !documentText.trim()}
                  className="w-full bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md hover:scale-[1.02]"
                >
                  {categorizing ? (
                    <span>Parsing Legal Nodes...</span>
                  ) : (
                    <>
                      <FileText size={14} className="text-slate-950" />
                      <span>Categorize & Match Advocate</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Categorization Results dashboard (Right) */}
          <div className="lg:col-span-3">
            {categoryResult ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/5 backdrop-blur-md p-8 rounded-[2rem] border border-white/10 shadow-lg space-y-6"
              >
                {/* Result header */}
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-white/10 pb-5">
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-bold text-[#C4A053] bg-white/5 px-2 py-0.5 border border-white/10 rounded uppercase">
                      Practice: {categoryResult.category}
                    </span>
                    <h3 className="text-lg font-semibold text-white pt-1">
                      {categoryResult.urduTitle || 'AI Case Categorization'}
                    </h3>
                  </div>

                  <div className={`text-xs px-3 py-1 rounded-full font-bold border ${
                    categoryResult.urgency === 'High'
                      ? 'bg-red-950/40 text-red-400 border-red-500/20 animate-pulse'
                      : 'bg-white/5 text-amber-400 border-white/10'
                  }`}>
                    Urgency: {categoryResult.urgency || 'Medium'}
                  </div>
                </div>

                {/* Main summaries */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Factual Summary</h4>
                    <p className="text-xs text-slate-200 leading-relaxed bg-white/5 p-3.5 rounded-xl border border-white/10 font-sans">
                      {categoryResult.summary}
                    </p>
                    {categoryResult.urduSummary && (
                      <p className="text-xs text-emerald-400 leading-relaxed text-right font-sans pt-1.5 pr-2">
                        {categoryResult.urduSummary}
                      </p>
                    )}
                  </div>

                  {/* Key elements metadata list */}
                  {categoryResult.keyEntities && categoryResult.keyEntities.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Key Extracted Entities</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {categoryResult.keyEntities.map((ent: string, idx: number) => (
                          <span key={idx} className="bg-white/10 text-emerald-400 text-[10px] px-2.5 py-1 rounded-full font-medium border border-white/10">
                            {ent}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions recomended */}
                  <div className="bg-white/5 p-4.5 rounded-[2rem] border border-white/10 space-y-1">
                    <h4 className="text-xs font-mono text-[#C4A053] uppercase tracking-wider font-bold">Recommended Legal Remedies</h4>
                    <p className="text-xs text-slate-200 leading-relaxed font-sans">
                      {categoryResult.recommendedAction}
                    </p>
                  </div>

                  {/* Match lawyer */}
                  {categoryResult.suggestedLawyer && (
                    <div className="bg-[#C4A053]/5 p-5 rounded-[2rem] border border-[#C4A053]/20 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-white/5 text-[#C4A053] border border-white/10 rounded-xl shrink-0">
                          <UserCheck size={18} />
                        </div>
                        <div>
                          <h5 className="text-xs text-slate-400 uppercase font-mono tracking-wide">Suggested Platform Advocate</h5>
                          <p className="text-sm font-bold text-white mt-0.5">{categoryResult.suggestedLawyer}</p>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => {
                          const lawyerSlug = categoryResult.suggestedLawyer.toLowerCase().replace(/advocate|barrister|mian|khan| /g, '').trim();
                          // Map common matches
                          let slug = 'zahid-jamil';
                          if (lawyerSlug.includes('asma')) slug = 'asma-hamid';
                          else if (lawyerSlug.includes('ali') || lawyerSlug.includes('ashfaq')) slug = 'ali-ashfaq';
                          else if (lawyerSlug.includes('sidra')) slug = 'sidra-qureshi';
                          else if (lawyerSlug.includes('bilal')) slug = 'bilal-ahmed';
                          else if (lawyerSlug.includes('aisha')) slug = 'aisha-malik';
                          onSelectLawyer(slug);
                        }}
                        className="bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-1 shrink-0 hover:scale-[1.02]"
                      >
                        <span>Select Counsel</span>
                        <ArrowRight size={13} />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="bg-white/5 backdrop-blur-md p-12 rounded-[2rem] border border-white/10 shadow-lg flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
                <FileText className="text-slate-500 w-10 h-10" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-white text-base">Awaiting Narrative Input</h3>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    Paste some descriptive legal text in the left input panel, and click analyze to extract structured case profiles.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
