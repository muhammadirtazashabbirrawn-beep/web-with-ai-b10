import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Server, Database, Shield, Zap, Terminal, GitBranch, Map, CheckCircle, ArrowRight } from 'lucide-react';
import { SITEMAP_NODE, DATABASE_SCHEMA_MODULES, TECHNICAL_PLANS } from '../data';

export default function DeveloperConsole() {
  const [activeTab, setActiveTab] = useState<'architecture' | 'sitemap' | 'db_schema' | 'user_flow' | 'security' | 'deployment' | 'roadmap'>('architecture');

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div id="developer-console" className="bg-white/5 backdrop-blur-md text-slate-200 rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl">
      {/* Console Header */}
      <div className="bg-white/5 px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
          </div>
          <div className="h-4 w-px bg-white/15"></div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#C4A053]">
            <Terminal size={14} />
            <span>sys_console@paklegal.gov.pk ~ build_v1.0.0</span>
          </div>
        </div>
        <div className="text-[11px] font-mono bg-white/5 text-emerald-400 px-3 py-1 rounded-full border border-white/10">
          ● ENVIRONMENT ACTIVE: SECURE CONTAINER
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 min-h-[550px]">
        {/* Sidebar Nav */}
        <div className="bg-white/5 p-4 border-r border-white/10 lg:col-span-1">
          <p className="text-[10px] font-mono uppercase text-slate-400 tracking-wider mb-4 px-3">TECHNICAL DELIVERABLES</p>
          <nav className="space-y-1 font-mono text-sm">
            {[
              { id: 'architecture', label: '1. App Architecture', icon: Server },
              { id: 'sitemap', label: '2. Sitemap & Hierarchy', icon: Map },
              { id: 'db_schema', label: '3. Database Schema', icon: Database },
              { id: 'user_flow', label: '4. User Flow & Funnel', icon: GitBranch },
              { id: 'security', label: '5. Security Plan', icon: Shield },
              { id: 'deployment', label: '6. CI/CD & Deploy', icon: Zap },
              { id: 'roadmap', label: '7. Future Roadmap', icon: CheckCircle },
            ].map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-all text-left ${
                    isSelected
                      ? 'bg-white/10 text-emerald-400 border-l-2 border-[#C4A053] font-bold'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon size={16} className={isSelected ? 'text-[#C4A053]' : 'text-slate-400'} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Console Content Screen */}
        <div className="p-6 md:p-8 lg:col-span-3 bg-transparent overflow-y-auto max-h-[600px]">
          {activeTab === 'architecture' && (
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-sans font-semibold text-white">Full-Stack Application Architecture</h3>
                <p className="text-sm text-slate-400 font-mono">Designed for high-load secure litigation management in Pakistan</p>
              </div>

              {/* Block Diagram representation */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
                <div className="bg-white/5 p-4 rounded-[2rem] border border-white/10">
                  <h4 className="text-emerald-400 font-bold mb-2">FRONTEND EDGE LAYER</h4>
                  <p className="text-slate-200 mb-2">Vite + React SPA</p>
                  <ul className="space-y-1.5 text-slate-400 list-disc list-inside">
                    <li>Tailwind CSS 4.0 Styling</li>
                    <li>Framer Motion Animations</li>
                    <li>Lucide Icons Library</li>
                    <li>Client PDF generation</li>
                  </ul>
                </div>
                <div className="bg-[#C4A053]/5 p-4 rounded-[2rem] border border-[#C4A053]/20 flex flex-col justify-between">
                  <div>
                    <h4 className="text-[#C4A053] font-bold mb-2">REST & WS PROXY SERVER</h4>
                    <p className="text-slate-200 mb-2">Node.js / Express Backend</p>
                    <ul className="space-y-1.5 text-slate-400 list-disc list-inside">
                      <li>Gemini API Middleware</li>
                      <li>In-Memory Persistent DB</li>
                      <li>Document Categorizer Service</li>
                      <li>Lead Logging Engine</li>
                    </ul>
                  </div>
                  <div className="text-[10px] text-emerald-400 bg-white/5 p-1.5 rounded mt-3 text-center border border-white/10">
                    PORT 3000 Ingress Routing
                  </div>
                </div>
                <div className="bg-white/5 p-4 rounded-[2rem] border border-white/10">
                  <h4 className="text-blue-400 font-bold mb-2">EXTERNAL INTEGRATIONS</h4>
                  <p className="text-slate-200 mb-2">Enterprise Services</p>
                  <ul className="space-y-1.5 text-slate-400 list-disc list-inside">
                    <li>Google GenAI (Gemini-3.5-flash)</li>
                    <li>State Bank of Pakistan APIs</li>
                    <li>FBR Active Taxpayer list (Mock)</li>
                    <li>Stripe Payment Gateway</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-3 text-sm text-slate-300 font-sans leading-relaxed">
                <h4 className="text-md font-semibold text-white">Architectural Strengths:</h4>
                <p>
                  <strong>1. Complete Secret Protection:</strong> The Gemini API is strictly routed through our backend 
                  endpoints (`/api/gemini/chat` and `/api/gemini/categorize`), ensuring that the client browser is never 
                  exposed to the sensitive `GEMINI_API_KEY`.
                </p>
                <p>
                  <strong>2. Local Fallback Resilience:</strong> If external API limits are reached, the Express backend automatically 
                  switches to our custom rule-based legal processing and categorization engine to ensure 100% platform uptime.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'sitemap' && (
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-sans font-semibold text-white">Interactive Sitemap & Routing Tree</h3>
                <p className="text-sm text-slate-400 font-mono">Structural hierarchy of public, dashboard, and API endpoints</p>
              </div>

              {/* Sitemap diagram rendering */}
              <div className="bg-[#04110E] p-6 rounded-[2rem] border border-white/10 font-mono text-xs overflow-x-auto">
                <div className="space-y-4">
                  <div className="text-emerald-400 font-bold">┌── {SITEMAP_NODE.name} (Workspace Root)</div>
                  {SITEMAP_NODE.children.map((sub, idx) => (
                    <div key={idx} className="ml-4 space-y-2">
                      <div className="text-yellow-500 font-semibold">├── {sub.name}</div>
                      {sub.children.map((child, cIdx) => (
                        <div key={cIdx} className="ml-8 text-slate-400">
                          {cIdx === sub.children.length - 1 ? '└──' : '├──'} <span className="text-slate-200">{child.name}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#C4A053]/5 p-4 rounded-[2rem] border border-[#C4A053]/20 text-sm">
                <p className="text-[#C4A053] font-bold mb-1">SEO Inherent Mapping:</p>
                <p className="text-slate-300 text-xs">
                  This sitemap structure maps 1:1 with automated SEO schema generation and dynamic Pakistani local keywords, 
                  ready to generate XML sitemaps for Google Search Console under `/sitemap.xml`.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'db_schema' && (
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-sans font-semibold text-white">Relational Database Entity Schema</h3>
                <p className="text-sm text-slate-400 font-mono">PostgreSQL compliant schema blueprints for secure transactional integrity</p>
              </div>

              <div className="space-y-6">
                {DATABASE_SCHEMA_MODULES.map((table, tIdx) => (
                  <div key={tIdx} className="bg-white/5 rounded-[2rem] border border-white/10 overflow-hidden">
                    <div className="bg-white/5 px-4 py-2.5 border-b border-white/10 flex justify-between items-center">
                      <span className="font-mono text-emerald-400 font-bold">TABLE: {table.tableName}</span>
                      <span className="text-xs text-slate-400 font-sans italic">{table.description}</span>
                    </div>
                    <table className="w-full text-left font-mono text-xs">
                      <thead>
                        <tr className="bg-[#04110E] text-slate-400 border-b border-white/10">
                          <th className="p-3">COLUMN NAME</th>
                          <th className="p-3">DATATYPE</th>
                          <th className="p-3">DESCRIPTION</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-slate-200">
                        {table.columns.map((col, cIdx) => (
                          <tr key={cIdx} className="hover:bg-white/5">
                            <td className="p-3 text-[#C4A053]">{col.name}</td>
                            <td className="p-3 text-emerald-500">{col.type}</td>
                            <td className="p-3 text-slate-400 font-sans">{col.desc}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'user_flow' && (
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-sans font-semibold text-white">Lead Generation & Appointment User Flow</h3>
                <p className="text-sm text-slate-400 font-mono">Detailed routing of anonymous traffic into qualified legal consultation bookings</p>
              </div>

              <div className="relative border-l border-emerald-900 ml-4 py-4 space-y-8 font-sans text-sm">
                {[
                  { title: '1. Traffic Landing & Entry Intent', desc: 'Visitor arrives at home page or specific practice area via targeted local search terms (e.g., "khula lawyers Lahore" or "FIA cybercrime advocate Islamabad").' },
                  { title: '2. Interaction with AI Legal Assistant', desc: 'User chats with our Gemini-powered assistant to clarify their doubts. AI identifies key Pakistani legal codes (PPC / CrPC) and suggests practice area categorization.' },
                  { title: '3. Lead Capture or Lawyer Booking', desc: 'User completes the free consultation request form (instantly logged in FBR/NAB console) OR chooses a verified High Court lawyer based on expertise and schedules an appointment.' },
                  { title: '4. Secure Document & Payment Sandbox', desc: 'User uploads relevant case files (FIR copy, property deeds, rent agreement) to the secure portal. Completes mock local payment sandbox (JazzCash / EasyPaisa / Stripe).' },
                  { title: '5. Instant Virtual Mediation & Video Session', desc: 'Lawyer accepts scheduling. Automated SMS reminders trigger. Secure built-in messaging workspace and video-consultation room activate.' }
                ].map((step, idx) => (
                  <div key={idx} className="relative pl-6">
                    <span className="absolute -left-[13px] top-1.5 w-6 h-6 rounded-full bg-[#04110E] border-2 border-[#C4A053] flex items-center justify-center text-xs text-[#C4A053] font-bold font-mono">
                      {idx + 1}
                    </span>
                    <h4 className="text-white font-semibold text-base mb-1">{step.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-sans font-semibold text-white">Enterprise Security & Compliance Plan</h3>
                <p className="text-sm text-slate-400 font-mono">Ensuring absolute data confidentiality for high-profile litigation files</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TECHNICAL_PLANS.securityPlan.points.map((p, idx) => (
                  <div key={idx} className="bg-white/5 p-5 rounded-[2rem] border border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold font-mono">
                      <Shield size={16} className="text-[#C4A053]" />
                      <span>{p.title}</span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed font-sans">{p.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'deployment' && (
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-sans font-semibold text-white">DevOps CI/CD & Deploy Orchestration</h3>
                <p className="text-sm text-slate-400 font-mono">Serverless scalability model for overseas Pakistanis and local enterprise clients</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {TECHNICAL_PLANS.deploymentPlan.points.map((p, idx) => (
                  <div key={idx} className="bg-white/5 p-5 rounded-[2rem] border border-white/10 space-y-2">
                    <div className="flex items-center gap-2 text-emerald-400 font-semibold font-mono">
                      <Zap size={16} className="text-[#C4A053]" />
                      <span>{p.title}</span>
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed font-sans">{p.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'roadmap' && (
            <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-sans font-semibold text-white">Strategic Future Feature Roadmap</h3>
                <p className="text-sm text-slate-400 font-mono">Scaling the Pakistan Legal Tech Platform with modern Web3 and GovTech integrations</p>
              </div>

              <div className="space-y-4">
                {[
                  { phase: 'Phase 1: Blockchain Notarization', description: 'Introduce decentralized hash-locking for property rent deeds and power of attorney documents. Legal agreements signed on our platform will generate unique secure cryptographic hashes on a private ledger, completely eliminating contract tampering disputes in Pakistan.' },
                  { phase: 'Phase 2: NADRA Biometric SDK Integration', description: 'Integrate the NADRA biometric authentication API. Allows advocates to instantly confirm the identity of their overseas clients before completing power of attorney or affidavit filings, preventing inheritance fraud.' },
                  { phase: 'Phase 3: Automated Case Alert Bot (LCC/HC)', description: 'Provide real-time integrations with the Lahore High Court, Karachi High Court, and Islamabad High Court case-cause list systems. Automatically alerts both lawyer and client on WhatsApp when their specific case number is listed for a hearing.' }
                ].map((item, idx) => (
                  <div key={idx} className="bg-[#C4A053]/5 p-5 rounded-[2rem] border border-[#C4A053]/20">
                    <h4 className="text-[#C4A053] font-bold font-mono text-sm uppercase mb-1">{item.phase}</h4>
                    <p className="text-sm text-slate-200 font-sans leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
