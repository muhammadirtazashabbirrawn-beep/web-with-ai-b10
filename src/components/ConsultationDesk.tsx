import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Video, Calendar, MessageSquare, Upload, FileText, CheckCircle, Clock, Send, CreditCard, DollarSign, Smartphone, SmartphoneNfc, ShieldCheck, HelpCircle } from 'lucide-react';
import { Appointment } from '../types';

interface ConsultationDeskProps {
  initialAppointments?: Appointment[];
  activeAppointmentId?: string;
}

export default function ConsultationDesk({ initialAppointments = [], activeAppointmentId }: ConsultationDeskProps) {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [selectedAppt, setSelectedAppt] = useState<Appointment | null>(null);
  const [chatMessage, setChatMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<'chat' | 'docs' | 'video' | 'payment'>('chat');

  // Video Consultation Room States
  const [videoStatus, setVideoStatus] = useState<'idle' | 'connecting' | 'active'>('idle');
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  // Payment states
  const [paymentMethod, setPaymentMethod] = useState<'jazzcash' | 'easypaisa' | 'stripe'>('jazzcash');
  const [paymentPhone, setPaymentPhone] = useState('');
  const [paymentOtp, setPaymentOtp] = useState('');
  const [paymentStep, setPaymentStep] = useState(1);
  const [isPaying, setIsPaying] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  // Fetch appointments from backend
  const fetchAppointments = async () => {
    try {
      const response = await fetch('/api/appointments');
      if (response.ok) {
        const data = await response.json();
        setAppointments(data);
        
        // Pick active appointment or first one
        if (activeAppointmentId) {
          const matched = data.find((a: Appointment) => a.id === activeAppointmentId);
          if (matched) setSelectedAppt(matched);
        } else if (data.length > 0 && !selectedAppt) {
          setSelectedAppt(data[0]);
        }
      }
    } catch (err) {
      console.error('Error loading appointments:', err);
    }
  };

  useEffect(() => {
    fetchAppointments();
    
    // Poll for message updates every 3 seconds for simulated chat experience
    const interval = setInterval(() => {
      if (selectedAppt) {
        fetch(`/api/appointments`)
          .then(res => res.json())
          .then(data => {
            const updated = data.find((a: Appointment) => a.id === selectedAppt.id);
            if (updated && JSON.stringify(updated.messages) !== JSON.stringify(selectedAppt.messages)) {
              setSelectedAppt(updated);
            }
          });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedAppt?.id, activeAppointmentId]);

  // Handle send message to backend
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatMessage.trim() || !selectedAppt) return;

    setIsSending(true);
    try {
      const response = await fetch(`/api/appointments/${selectedAppt.id}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: 'client',
          text: chatMessage
        })
      });

      if (response.ok) {
        const updatedAppt = await response.json();
        setSelectedAppt(updatedAppt);
        setChatMessage('');
      }
    } catch (err) {
      console.error('Error sending message:', err);
    } finally {
      setIsSending(false);
    }
  };

  // Simulated Payment Submission
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentStep === 1) {
      if (!paymentPhone) return;
      setPaymentStep(2); // Ask for OTP
    } else {
      setIsPaying(true);
      setTimeout(() => {
        setIsPaying(false);
        setIsPaid(true);
        // Mark current appointment as confirmed instantly!
        if (selectedAppt) {
          selectedAppt.status = 'Confirmed';
        }
      }, 2000);
    }
  };

  // Activate Video Room
  const triggerVideoCall = () => {
    setVideoStatus('connecting');
    setTimeout(() => {
      setVideoStatus('active');
    }, 1500);
  };

  return (
    <div className="space-y-8">
      {/* Workspace Header */}
      <div className="bg-white/5 backdrop-blur-md p-6 rounded-[2rem] border border-white/10 shadow-lg">
        <h2 className="text-2xl font-sans font-semibold text-white tracking-tight flex items-center gap-2">
          <MessageSquare className="text-[#C4A053]" />
          <span>Client Litigation Desk & Interactive Workspace</span>
        </h2>
        <p className="text-sm text-slate-400 mt-0.5">
          Access secure messaging, upload legal case files, pay consultation retainers, and join live high-definition legal consultations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Appointments Sidebar list */}
        <div className="lg:col-span-1 bg-white/5 backdrop-blur-md p-5 rounded-[2rem] border border-white/10 shadow-lg space-y-4 max-h-[600px] overflow-y-auto">
          <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Your Consultations</h3>
          <div className="space-y-2">
            {appointments.map((appt) => {
              const isSelected = selectedAppt?.id === appt.id;
              return (
                <button
                  key={appt.id}
                  onClick={() => { setSelectedAppt(appt); setPaymentStep(1); setIsPaid(false); }}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex flex-col gap-2 ${
                    isSelected
                      ? 'bg-white/15 border-[#C4A053]/50 ring-1 ring-[#C4A053]/30'
                      : 'bg-white/5 border-white/5 hover:border-white/10 hover:bg-white/10'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="font-semibold text-sm text-white">{appt.lawyerName}</span>
                    <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full border ${
                      appt.status === 'Confirmed'
                        ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20'
                        : appt.status === 'Completed'
                        ? 'bg-white/5 text-slate-400 border-white/10'
                        : 'bg-amber-950/40 text-amber-400 border-amber-500/20'
                    }`}>
                      {appt.status}
                    </span>
                  </div>
                  <div className="space-y-1 text-xs text-slate-400">
                    <p className="flex items-center gap-1">
                      <Calendar size={12} className="text-slate-400" />
                      <span>{appt.dateTime.replace('T', ' at ')}</span>
                    </p>
                    <p className="font-medium text-slate-300 truncate">Topic: {appt.practiceArea}</p>
                  </div>
                </button>
              );
            })}
            {appointments.length === 0 && (
              <p className="text-center py-8 text-xs text-slate-400">
                No booked consultations yet. Search lawyers to schedule one!
              </p>
            )}
          </div>
        </div>

        {/* Dynamic Workspace Workspace */}
        <div className="lg:col-span-3 space-y-6">
          {selectedAppt ? (
            <div className="bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 shadow-lg overflow-hidden min-h-[500px] flex flex-col">
              {/* Workspace Top Menu */}
              <div className="bg-white/5 border-b border-white/10 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-medium text-[#C4A053] bg-white/5 border border-white/10 px-2.5 py-1 rounded">
                    CASE ID: {selectedAppt.id.toUpperCase()}
                  </span>
                  <h4 className="font-semibold text-white text-sm hidden sm:block">
                    Counsel: {selectedAppt.lawyerName}
                  </h4>
                </div>

                <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-xl border border-white/10 text-xs font-medium">
                  {[
                    { id: 'chat', label: 'Chat', icon: MessageSquare },
                    { id: 'docs', label: 'Document Vault', icon: FileText },
                    { id: 'video', label: 'Video Consultation', icon: Video },
                    { id: 'payment', label: 'Retainer Fee', icon: CreditCard },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const isSelected = activeWorkspaceTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveWorkspaceTab(tab.id as any)}
                        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg transition-all ${
                          isSelected
                            ? 'bg-[#C4A053] text-slate-950 font-bold shadow-sm'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Icon size={14} />
                        <span className="hidden md:inline">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Workspace Screens */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                {activeWorkspaceTab === 'chat' && (
                  <div className="flex-1 flex flex-col justify-between h-[400px]">
                    {/* Chat log */}
                    <div className="space-y-3 overflow-y-auto max-h-[320px] p-2 bg-[#04110E]/10 rounded-2xl border border-white/5 mb-4 flex-1">
                      {selectedAppt.messages && selectedAppt.messages.length > 0 ? (
                        selectedAppt.messages.map((msg, idx) => {
                          const isMe = msg.sender === 'client';
                          return (
                            <div
                              key={idx}
                              className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                            >
                              <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs space-y-1 ${
                                isMe
                                  ? 'bg-[#C4A053]/20 border border-[#C4A053]/30 text-white rounded-tr-none'
                                  : 'bg-white/10 text-white border border-white/5 shadow-sm rounded-tl-none'
                              }`}>
                                <p className="leading-relaxed">{msg.text}</p>
                                <p className={`text-[8px] text-right ${isMe ? 'text-emerald-400' : 'text-slate-400'} font-mono`}>
                                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <p className="text-center py-12 text-xs text-slate-400">
                          Secure channel opened. Start a conversation with your counsel.
                        </p>
                      )}
                    </div>

                    {/* Chat Input form */}
                    <form onSubmit={handleSendMessage} className="flex gap-2.5">
                      <input
                        type="text"
                        placeholder="Type a secure message to your advocate..."
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
                      />
                      <button
                        type="submit"
                        disabled={isSending || !chatMessage.trim()}
                        className="bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 disabled:opacity-50 hover:scale-[1.02]"
                      >
                        <Send size={12} />
                        <span className="hidden sm:inline">Send</span>
                      </button>
                    </form>
                  </div>
                )}

                {activeWorkspaceTab === 'docs' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-semibold text-white text-sm">Case Legal Files</h4>
                        <p className="text-xs text-slate-400">Secure AES-256 cloud encrypted sandbox vault</p>
                      </div>
                      <div className="relative">
                        <button className="bg-white/5 hover:bg-white/10 text-slate-200 text-xs px-3.5 py-2 rounded-xl transition-all font-medium flex items-center gap-1.5 border border-white/10">
                          <Upload size={13} />
                          <span>Upload File</span>
                        </button>
                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
                      </div>
                    </div>

                    {/* Document list */}
                    <div className="space-y-2">
                      {selectedAppt.documents && selectedAppt.documents.length > 0 ? (
                        selectedAppt.documents.map((doc, idx) => (
                          <div
                            key={idx}
                            className="bg-white/5 p-4 rounded-[2rem] border border-white/10 flex items-center justify-between gap-4"
                          >
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-white/5 text-[#C4A053] border border-white/10 rounded-lg">
                                <FileText size={18} />
                              </div>
                              <div>
                                <p className="text-xs font-semibold text-white">{doc.name}</p>
                                <p className="text-[10px] text-slate-400 font-mono">Size: {doc.size} • Encrypted</p>
                              </div>
                            </div>
                            <button className="text-xs text-[#C4A053] hover:underline font-medium">
                              Inspect Sandbox
                            </button>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-12 border border-dashed border-white/15 rounded-[2rem] bg-white/5">
                          <FileText className="text-slate-500 w-8 h-8 mx-auto mb-2" />
                          <p className="text-xs text-slate-300 font-medium">No documents attached to this case file.</p>
                          <p className="text-[10px] text-slate-400 max-w-xs mx-auto mt-1">
                            Attach scans of your CNIC, related FIRs, power of attorney, or registry papers securely here.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {activeWorkspaceTab === 'video' && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-white text-sm">Virtual Legal Consultation Room</h4>
                      <p className="text-xs text-slate-400">High-definition WebRTC video mediation link</p>
                    </div>

                    {videoStatus === 'idle' && (
                      <div className="bg-white/5 backdrop-blur-md text-white rounded-[2rem] p-12 text-center flex flex-col items-center justify-center space-y-4 border border-white/10">
                        <div className="p-4 bg-emerald-950/40 text-emerald-400 rounded-full border border-emerald-900/40 animate-pulse">
                          <Video className="w-10 h-10" />
                        </div>
                        <div className="space-y-1">
                          <h5 className="font-semibold text-base">Secure Video Room Ready</h5>
                          <p className="text-xs text-slate-400 max-w-sm mx-auto">
                            Join your scheduled legal consultation with <strong>{selectedAppt.lawyerName}</strong>. 
                            Our meeting rooms support integrated real-time audio and legal document share.
                          </p>
                        </div>
                        <button
                          onClick={triggerVideoCall}
                          className="bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 text-xs font-bold px-6 py-2.5 rounded-xl transition-all shadow-md flex items-center gap-1.5 hover:scale-[1.02]"
                        >
                          <Video size={14} />
                          <span>Join Consultation Room</span>
                        </button>
                      </div>
                    )}

                    {videoStatus === 'connecting' && (
                      <div className="bg-[#04110E] text-white rounded-[2rem] p-24 text-center flex flex-col items-center justify-center space-y-4 border border-white/10">
                        <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-xs font-mono text-emerald-400">Establishing TLS encrypted voice and camera bridge...</p>
                      </div>
                    )}

                    {videoStatus === 'active' && (
                      <div className="space-y-4">
                        {/* Interactive Simulated Video stream */}
                        <div className="relative bg-[#04110E] rounded-[2rem] aspect-video overflow-hidden border border-white/10 flex items-center justify-center">
                          {/* Lawyer Simulated Video Feed */}
                          {!isVideoOff ? (
                            <div className="absolute inset-0 flex items-center justify-center bg-[#04110E]">
                              <div className="text-center text-white space-y-2">
                                <Video className="w-12 h-12 mx-auto text-emerald-400 opacity-60 animate-bounce" />
                                <p className="text-xs font-mono">Counsel: {selectedAppt.lawyerName}</p>
                                <p className="text-[10px] text-[#C4A053] font-mono">Court Standing: Active Advocate</p>
                              </div>
                            </div>
                          ) : (
                            <p className="text-xs text-slate-500 font-mono">Camera Feed Terminated</p>
                          )}

                          {/* Client Simulated Overlay (Picture in Picture) */}
                          <div className="absolute bottom-4 right-4 w-32 aspect-video bg-gray-950 rounded-xl border border-gray-700 flex items-center justify-center overflow-hidden">
                            <span className="text-[9px] text-gray-400 font-mono">You (Client)</span>
                          </div>

                          {/* Controls bar */}
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/80 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10 flex items-center gap-3 text-xs">
                            <button
                              onClick={() => setIsMuted(!isMuted)}
                              className={`px-3 py-1.5 rounded-lg font-semibold ${isMuted ? 'bg-red-600 text-white' : 'text-gray-300 hover:text-white'}`}
                            >
                              {isMuted ? 'Unmute' : 'Mute Mic'}
                            </button>
                            <button
                              onClick={() => setIsVideoOff(!isVideoOff)}
                              className={`px-3 py-1.5 rounded-lg font-semibold ${isVideoOff ? 'bg-red-600 text-white' : 'text-gray-300 hover:text-white'}`}
                            >
                              {isVideoOff ? 'Turn Camera On' : 'Turn Camera Off'}
                            </button>
                            <button
                              onClick={() => setVideoStatus('idle')}
                              className="px-3 py-1.5 rounded-lg bg-red-600 text-white hover:bg-red-700 font-bold"
                            >
                              Leave Call
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeWorkspaceTab === 'payment' && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-white text-sm">Consultation Retainer Checkout</h4>
                      <p className="text-xs text-slate-400">Complete retainer payment to permanently lock your booking slot</p>
                    </div>

                    {isPaid ? (
                      <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-[2rem] p-8 text-center space-y-4">
                        <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-full w-12 h-12 mx-auto flex items-center justify-center">
                          <CheckCircle className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h5 className="font-semibold text-white">Payment Completed successfully!</h5>
                          <p className="text-xs text-slate-300">
                            A transaction confirmation receipt has been sent to your registered email {selectedAppt.clientEmail}.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Selector */}
                        <div className="space-y-4">
                          <h5 className="text-xs font-mono font-bold text-slate-400 uppercase">1. SELECT CHANNEL</h5>
                          <div className="grid grid-cols-1 gap-2.5">
                            {[
                              { id: 'jazzcash', name: 'JazzCash Mobile Wallet', desc: 'Instant checkouts via PIN' },
                              { id: 'easypaisa', name: 'EasyPaisa Mobile Wallet', desc: 'Secure smartphone payment' },
                              { id: 'stripe', name: 'Stripe Global Checkout', desc: 'Credit / Debit card payment' },
                            ].map((method) => (
                              <button
                                key={method.id}
                                onClick={() => { setPaymentMethod(method.id as any); setPaymentStep(1); setIsPaid(false); }}
                                className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                                  paymentMethod === method.id
                                    ? 'bg-[#C4A053] text-slate-950 border-transparent shadow-md font-bold'
                                    : 'bg-white/5 text-white border-white/5 hover:border-white/10 hover:bg-white/10'
                                }`}
                              >
                                <Smartphone className={`w-5 h-5 mt-0.5 ${paymentMethod === method.id ? 'text-slate-950' : 'text-slate-400'}`} />
                                <div className="space-y-0.5">
                                  <p className="text-xs font-bold">{method.name}</p>
                                  <p className={`text-[10px] ${paymentMethod === method.id ? 'text-slate-800 font-medium' : 'text-slate-400'}`}>{method.desc}</p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Interactive form */}
                        <div className="space-y-4 bg-white/5 p-6 rounded-[2rem] border border-white/10">
                          <h5 className="text-xs font-mono font-bold text-slate-400 uppercase">2. SECURE CHECKOUT FORM</h5>
                          <form onSubmit={handlePaymentSubmit} className="space-y-4">
                            {paymentStep === 1 ? (
                              <div className="space-y-3">
                                <div className="space-y-1">
                                  <label className="text-[11px] font-semibold text-[#C4A053] font-mono">
                                    {paymentMethod === 'stripe' ? 'Credit Card Number' : 'Account Mobile Number (Jazz/Telenor)'}
                                  </label>
                                  <input
                                    type="text"
                                    required
                                    placeholder={paymentMethod === 'stripe' ? '4242 4242 4242 4242' : '0300 1234567'}
                                    value={paymentPhone}
                                    onChange={(e) => setPaymentPhone(e.target.value)}
                                    className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
                                  />
                                </div>

                                <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex justify-between items-center text-xs">
                                  <span className="text-slate-300 font-medium">Fee:</span>
                                  <span className="font-bold text-[#C4A053]">PKR 5,000</span>
                                </div>

                                <button
                                  type="submit"
                                  className="w-full bg-[#C4A053] hover:bg-[#b08e45] text-slate-950 py-2.5 rounded-xl text-xs font-bold transition-all hover:scale-[1.02]"
                                >
                                  {paymentMethod === 'stripe' ? 'Complete Card Sandbox' : 'Send Push PIN Request'}
                                </button>
                              </div>
                            ) : (
                              <div className="space-y-3">
                                <p className="text-xs text-slate-300 text-center">
                                  Simulated PIN confirmation message dispatched to {paymentPhone}. Enter dummy OTP below.
                                </p>
                                <div className="space-y-1">
                                  <label className="text-[11px] font-semibold text-[#C4A053] font-mono">Enter 4-Digit OTP / PIN</label>
                                  <input
                                    type="password"
                                    required
                                    maxLength={4}
                                    placeholder="••••"
                                    value={paymentOtp}
                                    onChange={(e) => setPaymentOtp(e.target.value)}
                                    className="w-full p-2.5 bg-white/5 border border-white/10 rounded-xl text-center text-sm text-white font-bold tracking-widest focus:outline-none focus:ring-1 focus:ring-[#C4A053] focus:bg-white/10"
                                  />
                                </div>

                                <button
                                  type="submit"
                                  disabled={isPaying}
                                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 hover:scale-[1.02]"
                                >
                                  {isPaying ? (
                                    <span>Verifying Secure PIN...</span>
                                  ) : (
                                    <>
                                      <ShieldCheck size={14} className="text-white" />
                                      <span>Authorize Retention Payment</span>
                                    </>
                                  )}
                                </button>
                              </div>
                            )}
                          </form>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white/5 backdrop-blur-md p-12 rounded-[2rem] border border-white/10 shadow-lg flex flex-col items-center justify-center text-center space-y-4 min-h-[400px]">
              <div className="p-4 bg-white/5 border border-white/10 text-[#C4A053] rounded-full">
                <MessageSquare className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h3 className="font-semibold text-white text-lg">Your Workspace is Ready</h3>
                <p className="text-sm text-slate-300 max-w-sm">
                  Choose a booked legal consultation from the left menu bar to chat with counsel, manage case files, make retainer payments, and join video calls.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
