"use client";
import { useState } from "react";
import { ArrowLeft, Mail, MapPin, CheckCircle2, Send, Loader2 } from "lucide-react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import { portfolioData } from "@/data/portfolio";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      })
      .catch((error) => {
        console.error("Email Error:", error);
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--primary)] blur-[120px] opacity-20 rounded-full pointer-events-none"></div>

      <div className="max-w-4xl w-full z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-[var(--text-muted)] hover:text-white transition-colors mb-8">
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Side: Info */}
          <div>
            <h1 className="text-5xl font-serif font-bold mb-6">Let's Connect.</h1>
            <p className="text-[var(--text-muted)] font-light mb-10 leading-relaxed">
              I'm always open to discussing new ideas, collaborations, or exciting opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#14090c] border border-[var(--border-color)] flex items-center justify-center text-[var(--primary)]">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-muted)]">Email</p>
                  <p className="font-medium">{portfolioData.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#14090c] border border-[var(--border-color)] flex items-center justify-center text-[var(--primary)]">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm text-[var(--text-muted)]">Location</p>
                  <p className="font-medium">Hyderabad, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl relative">
            <div className="space-y-5">
              <div>
                <label className="text-sm font-medium text-gray-300 mb-1 block">Your Name</label>
                <input required type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-[#0a0a0c] border border-[var(--border-color)] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--primary)] transition-colors" placeholder="Ali" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-300 mb-1 block">Your Email</label>
                <input required type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-[#0a0a0c] border border-[var(--border-color)] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--primary)] transition-colors" placeholder="ali@example.com" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-300 mb-1 block">Message</label>
                <textarea required rows={4} value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full bg-[#0a0a0c] border border-[var(--border-color)] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[var(--primary)] transition-colors resize-none" placeholder="Hello Farah..."></textarea>
              </div>
              <button 
                type="submit" 
                disabled={status === "loading"}
                className="w-full py-3.5 bg-[var(--primary)] hover:bg-[var(--primary-hover)] text-white font-medium rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {status === "loading" ? (
                  <><Loader2 size={18} className="animate-spin" /> Sending...</>
                ) : status === "success" ? (
                  <><CheckCircle2 size={18} /> Message Sent!</>
                ) : status === "error" ? (
                  "Error! Try Again"
                ) : (
                  <>Send Message <Send size={16} /></>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}