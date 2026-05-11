"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    // Simulate send delay — wire up to your email provider (Resend, SendGrid, etc.)
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[300px] text-center gap-4 p-8 rounded-2xl border border-[rgba(236,178,33,0.2)] bg-[rgba(236,178,33,0.03)]">
        <CheckCircle size={40} className="text-[#ecb221]" />
        <h3 className="font-display text-xl font-medium text-[#f0ece4]">Message sent!</h3>
        <p className="text-[#555] text-sm">Peter will get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {[
        { id: "name", label: "Your name", type: "text", placeholder: "Peter Smith" },
        { id: "email", label: "Email address", type: "email", placeholder: "you@example.com" },
      ].map(({ id, label, type, placeholder }) => (
        <div key={id}>
          <label htmlFor={id} className="block text-xs text-[#555] mb-1.5 uppercase tracking-widest">
            {label}
          </label>
          <input
            id={id}
            type={type}
            required
            placeholder={placeholder}
            value={(form as any)[id]}
            onChange={(e) => setForm({ ...form, [id]: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] text-[#f0ece4] placeholder-[#333] text-sm focus:outline-none focus:border-[#ecb221] focus:ring-1 focus:ring-[rgba(236,178,33,0.3)] transition-all duration-300"
          />
        </div>
      ))}

      <div>
        <label htmlFor="message" className="block text-xs text-[#555] mb-1.5 uppercase tracking-widest">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          placeholder="Tell Peter what's on your mind…"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] text-[#f0ece4] placeholder-[#333] text-sm focus:outline-none focus:border-[#ecb221] focus:ring-1 focus:ring-[rgba(236,178,33,0.3)] transition-all duration-300 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#ecb221] text-[#0c0c0c] font-medium text-sm hover:bg-[#f9cf53] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? (
          <div className="w-4 h-4 border-2 border-[#0c0c0c] border-t-transparent rounded-full animate-spin" />
        ) : (
          <>
            Send Message <Send size={14} />
          </>
        )}
      </button>
    </form>
  );
}
