import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 pt-8">
      <div className="bg-[#F1ECE4] rounded-3xl p-8 sm:p-10">
        <span className="text-xs font-bold uppercase text-[#9A6F2B]">CONTACTS</span>
        <h1 className="text-3xl font-bold text-[#111111] mt-1 mb-6">Get in Touch</h1>

        {submitted ? (
          <div className="bg-white rounded-xl p-8 text-center space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <p className="font-bold text-sm">Thank you! Our team will contact you shortly.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
            <input
              required
              type="text"
              placeholder="Your Name"
              className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-xs"
            />
            <input
              required
              type="email"
              placeholder="Email Address"
              className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-xs"
            />
            <textarea
              required
              rows="4"
              placeholder="Message or inquiry..."
              className="w-full bg-white border border-neutral-200 rounded-xl px-4 py-3 text-xs"
            />
            <button
              type="submit"
              className="bg-[#111111] hover:bg-[#2b2b2b] text-white text-xs font-bold px-7 py-3.5 rounded-full transition"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
