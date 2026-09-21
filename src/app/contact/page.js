"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Gamepad2, ArrowLeft, Mail, Send, CheckCircle2, MessageSquare, HelpCircle, ShieldAlert } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "general",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen py-6 sm:py-10 px-3 sm:px-6 max-w-5xl mx-auto flex flex-col gap-6 sm:gap-8">
      {/* Top Bar Navigation */}
      <div className="flex items-center justify-between bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-md border border-white/60">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-teal-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Games</span>
        </Link>
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-cyan-500 to-teal-500 flex items-center justify-center text-white shadow-sm">
            <Gamepad2 className="w-4 h-4" />
          </div>
          <span className="text-base sm:text-lg font-black tracking-tight text-slate-900">
            GAME<span className="text-teal-500">ARENA</span>
          </span>
        </Link>
      </div>

      {/* Hero Header */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-xl border border-white/60 space-y-3">
        <div className="flex items-center gap-2 text-teal-600 font-bold text-xs uppercase tracking-wider">
          <Mail className="w-4 h-4" />
          <span>Get in Touch</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Contact Us
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
          Have a question, feedback, game submission, or copyright inquiry? Reach out to the{" "}
          <strong>Dvs solution</strong> team and we will get back to you promptly.
        </p>
      </div>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contact Info Cards */}
        <div className="space-y-4">
          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/60 space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">General Support</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Questions about gameplay, leaderboards, or platform issues.
            </p>
            <p className="text-xs font-bold text-teal-600">support@game-arena.com</p>
          </div>

          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/60 space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">Game Submissions</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you an HTML5/WebGL game developer? Showcase your games with us!
            </p>
            <p className="text-xs font-bold text-teal-600">developers@game-arena.com</p>
          </div>

          <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/60 space-y-2">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-900">DMCA & Legal</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Copyright notices and intellectual property inquiries.
            </p>
            <p className="text-xs font-bold text-rose-600">legal@dvssolution.com</p>
          </div>
        </div>

        {/* Form Container */}
        <div className="md:col-span-2 bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-xl border border-white/60">
          {isSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-teal-50 text-teal-500 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-black text-slate-900">Message Received!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you for reaching out to Dvs solution. Our team will review your message and reply via email within 24-48 hours.
              </p>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ name: "", email: "", subject: "general", message: "" });
                }}
                className="px-6 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs sm:text-sm transition-colors shadow-md"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg sm:text-xl font-black text-slate-900 mb-2">
                Send Us a Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Inquiry Subject *</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
                >
                  <option value="general">General Inquiry / Feedback</option>
                  <option value="developer">Game Developer Submission</option>
                  <option value="dmca">DMCA / Copyright Notice</option>
                  <option value="partnership">Advertising & Partnerships</option>
                  <option value="bug">Report a Bug / Broken Game</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Your Message *</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you today?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 rounded-2xl bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-teal-500/25 active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Submit Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
