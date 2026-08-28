import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ArrowRight, CheckCircle2, Loader2, Sparkles, X, Mail, Building, User, MessageSquare } from "lucide-react";
import { toast } from "sonner";

interface ContactModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultProduct?: string;
}

export function ContactModal({ open, onOpenChange, defaultProduct = "General Inquiry" }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [interest, setInterest] = useState(defaultProduct);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Sync interest if defaultProduct changes
  React.useEffect(() => {
    if (defaultProduct) {
      setInterest(defaultProduct);
    }
  }, [defaultProduct]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error("Please fill in your name and work email.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      toast.success("Inquiry received! A MOSTECH enterprise advisor will contact you shortly.");
    }, 900);
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setCompany("");
    setMessage("");
    setSubmitted(false);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-w-xl w-[92vw] p-0 bg-[#020d22] border border-blue-500/30 text-white rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.85)] backdrop-blur-2xl overflow-hidden"
      >
        {/* Glow accent */}
        <div className="absolute -top-24 -left-24 w-56 h-56 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-56 h-56 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative p-6 sm:p-7">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="absolute top-5 right-5 z-20 p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>

          {!submitted ? (
            <>
              <DialogHeader className="text-left space-y-1.5 mb-5">
                <div className="flex items-center gap-2.5 flex-wrap mb-1">
                  <div className="bg-white px-2.5 py-1 rounded-md shadow-xs inline-flex items-center">
                    <img
                      src="/images/logo.webp"
                      alt="MOSTECH"
                      style={{ height: "20px", width: "auto", maxWidth: "120px", display: "block" }}
                    />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-500/30 text-blue-400 text-[11px] font-semibold uppercase tracking-wider">
                    <Sparkles size={12} className="text-blue-400" />
                    <span>Dubai Enterprise Hub</span>
                  </div>
                </div>
                <DialogTitle className="text-xl sm:text-2xl font-bold tracking-tight text-white font-['Manrope']">
                  Let&apos;s Build What&apos;s Next
                </DialogTitle>
                <DialogDescription className="text-slate-300 text-xs sm:text-sm">
                  Schedule a consultation with our engineering &amp; solutions architects.
                </DialogDescription>
              </DialogHeader>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <User size={13} className="text-blue-400" /> Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Tariq Al-Mansoor"
                      className="w-full px-3.5 py-2 bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg text-xs sm:text-sm text-white placeholder-slate-500 transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <Mail size={13} className="text-blue-400" /> Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tariq@company.com"
                      className="w-full px-3.5 py-2 bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg text-xs sm:text-sm text-white placeholder-slate-500 transition-all outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                      <Building size={13} className="text-blue-400" /> Company / Organization
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Global Logistics Corp"
                      className="w-full px-3.5 py-2 bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg text-xs sm:text-sm text-white placeholder-slate-500 transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">
                      Solution Interest
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-3.5 py-2 bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg text-xs sm:text-sm text-white transition-all outline-none cursor-pointer"
                    >
                      <option value="Mostech NEXORA — ERP">Mostech NEXORA — ERP</option>
                      <option value="Mostech HUVIA — HRMS">Mostech HUVIA — HRMS</option>
                      <option value="Project Management">Project Management</option>
                      <option value="Task Management">Task Management</option>
                      <option value="WhatsApp Chatbot">WhatsApp Chatbot</option>
                      <option value="XML / eCTD Solution">XML / eCTD Solution</option>
                      <option value="AI & Automation">AI & Automation</option>
                      <option value="Advanced Robotics">Advanced Robotics</option>
                      <option value="VR & Immersive Tech">VR & Immersive Tech</option>
                      <option value="General Enterprise Consultation">General Enterprise Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <MessageSquare size={13} className="text-blue-400" /> Project Goals / Message
                  </label>
                  <textarea
                    rows={2.5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your requirements, timeline, or objectives..."
                    className="w-full px-3.5 py-2 bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-lg text-xs sm:text-sm text-white placeholder-slate-500 transition-all outline-none resize-none"
                  />
                </div>

                <div className="pt-2 flex items-center justify-between gap-4">
                  <p className="text-[11px] text-slate-400">
                    🔒 Strict enterprise NDA &amp; UAE privacy.
                  </p>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold text-sm shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white font-['Manrope']">Thank You!</h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Your request regarding <strong className="text-blue-400">{interest}</strong> has been prioritized. Our enterprise solutions director will contact you at <strong className="text-white">{email}</strong> within 1 business day.
              </p>
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
