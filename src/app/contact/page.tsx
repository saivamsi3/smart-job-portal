"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";

const channels = [
  { icon: Mail, label: "Email", value: "support@smartjobs.com" },
  { icon: Phone, label: "Helpline", value: "+1 (800) 555-0199" },
  { icon: MapPin, label: "Location", value: "Tech Park, Bengaluru & SF" },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <main className="relative min-h-[calc(100vh-80px)] flex flex-col justify-center overflow-hidden bg-slate-50 py-8 sm:py-12 dark:bg-[#070b14]">
      {/* Background ambient lighting */}
      <div className="hero-grid absolute inset-0 pointer-events-none" />
      <div className="pointer-events-none absolute -top-32 left-1/3 h-80 w-80 rounded-full bg-blue-600/15 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-600 dark:border-blue-400/20 dark:bg-blue-500/10 dark:text-blue-400 backdrop-blur-md">
            <Sparkles size={13} /> Contact Support
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Get in touch with us
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Have questions about platform features, recruiter access, or candidate profiles?
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3 max-w-4xl mx-auto">
          {/* Channels Column */}
          <div className="space-y-3">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <div
                  key={channel.label}
                  className="glass-card flex items-center gap-3 rounded-2xl p-3.5 border border-slate-200/80 dark:border-white/10"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md">
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {channel.label}
                    </p>
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {channel.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Form Column */}
          <div className="glass-card rounded-2xl p-6 lg:col-span-2 border border-slate-200/80 dark:border-white/10 shadow-xl">
            {sent ? (
              <div className="flex flex-col items-center justify-center py-10 text-center space-y-3">
                <CheckCircle2 size={40} className="text-emerald-500" />
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                  Message Sent!
                </h2>
                <p className="max-w-xs text-xs text-slate-600 dark:text-slate-300">
                  Thank you, {form.name || "friend"}. Our team will get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Full Name
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                    placeholder="Jane Doe"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                    placeholder="jane@example.com"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Subject
                  </label>
                  <input
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                    placeholder="How can we help?"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Message
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-slate-800 dark:text-white"
                    placeholder="Describe your inquiry..."
                  />
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-2.5 text-xs font-bold text-white shadow-md shadow-blue-500/20 transition hover:scale-105"
                  >
                    <span>Send Message</span>
                    <Send size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
