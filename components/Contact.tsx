"use client";

import { useState, FormEvent } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    programme: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-[#F59D23]/10 text-[#F59D23] text-sm font-600 rounded-full mb-3">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-800 text-[#2D2A8C] mb-4">
            Contact Us
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Have questions about admissions or want to visit? Reach out to us —
            we&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="flex flex-col gap-6">
            {/* Address */}
            <div className="flex items-start gap-4 bg-blue-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-[#2D2A8C] flex items-center justify-center text-white text-xl shrink-0">
                📍
              </div>
              <div>
                <h3 className="font-700 text-[#2D2A8C] mb-1">Our Address</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Plot 11 Road 1 Site C,
                  <br />
                  Satellite Town,
                  <br />
                  Lagos, Nigeria.
                </p>
              </div>
            </div>

            {/* Phone Numbers */}
            <div className="flex items-start gap-4 bg-sky-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-[#27B8F4] flex items-center justify-center text-white text-xl shrink-0">
                📞
              </div>
              <div>
                <h3 className="font-700 text-[#27B8F4] mb-2">Phone Numbers</h3>
                <div className="flex flex-col gap-1">
                  {[
                    "08159550550",
                    "08132324243",
                    "08158550550",
                  ].map((num) => (
                    <a
                      key={num}
                      href={`tel:${num}`}
                      id={`phone-${num}`}
                      className="text-gray-700 text-sm font-500 hover:text-[#27B8F4] transition-colors"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Admission Hours */}
            <div className="flex items-start gap-4 bg-green-50 rounded-2xl p-6">
              <div className="w-12 h-12 rounded-xl bg-[#34B44A] flex items-center justify-center text-white text-xl shrink-0">
                🕗
              </div>
              <div>
                <h3 className="font-700 text-[#34B44A] mb-1">School Hours</h3>
                <p className="text-gray-600 text-sm">
                  Monday – Friday: 7:30 AM – 3:00 PM
                  <br />
                  Saturday: 9:00 AM – 12:00 PM (Admin)
                </p>
              </div>
            </div>

            {/* Map embed placeholder */}
            <div className="rounded-2xl overflow-hidden border-2 border-[#2D2A8C]/10 h-48 bg-gradient-to-br from-[#EEF0FF] to-[#E8F7FF] flex flex-col items-center justify-center gap-2 text-[#2D2A8C]">
              <span className="text-4xl">🗺️</span>
              <p className="font-600 text-sm">Satellite Town, Lagos</p>
              <p className="text-xs text-gray-400">Plot 11 Road 1 Site C</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gradient-to-br from-[#2D2A8C] to-[#27B8F4] rounded-3xl p-8 shadow-xl shadow-blue-300/30">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-white gap-4 py-16">
                <div className="text-6xl">🎉</div>
                <h3 className="text-2xl font-800">Thank You!</h3>
                <p className="text-blue-100 max-w-sm">
                  We&apos;ve received your message. Our admissions team will
                  reach out to you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-3 bg-white text-[#2D2A8C] font-700 rounded-xl hover:bg-blue-50 transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-700 text-white mb-6">
                  Admission Enquiry
                </h3>
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                  id="contact-form"
                >
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-blue-100 text-sm font-500 mb-1"
                    >
                      Parent / Guardian Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder:text-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-blue-100 text-sm font-500 mb-1"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="e.g. 08012345678"
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder:text-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-blue-100 text-sm font-500 mb-1"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder:text-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 transition-all"
                    />
                  </div>

                  {/* Programme */}
                  <div>
                    <label
                      htmlFor="contact-programme"
                      className="block text-blue-100 text-sm font-500 mb-1"
                    >
                      Programme of Interest *
                    </label>
                    <select
                      id="contact-programme"
                      name="programme"
                      required
                      value={form.programme}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white text-sm focus:outline-none focus:ring-2 focus:ring-white/40 transition-all appearance-none"
                    >
                      <option value="" className="text-gray-800 bg-white">
                        Select a programme
                      </option>
                      <option value="creche" className="text-gray-800 bg-white">
                        Creche (0 – 2 years)
                      </option>
                      <option
                        value="nursery"
                        className="text-gray-800 bg-white"
                      >
                        Nursery (3 – 5 years)
                      </option>
                      <option
                        value="primary"
                        className="text-gray-800 bg-white"
                      >
                        Primary (6 – 12 years)
                      </option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-blue-100 text-sm font-500 mb-1"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Any additional questions or information..."
                      className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder:text-blue-200 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 transition-all resize-none"
                    />
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    className="w-full py-4 bg-white text-[#2D2A8C] font-700 rounded-xl hover:bg-blue-50 transition-colors shadow-lg mt-2 text-sm"
                  >
                    Submit Enquiry →
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
