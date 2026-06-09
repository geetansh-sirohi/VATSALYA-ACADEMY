import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import SectionDivider from '../components/SectionDivider';
import { GlassEffect, GlassFilter } from '../components/ui/liquid-glass';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    childAge: '',
    message: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showToast, setShowToast] = useState(false);

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) tempErrors.name = "Your name is required";
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[\s-]/g, ''))) {
      tempErrors.phone = "Please enter a valid 10-digit phone number";
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (formData.childAge.trim() && (isNaN(Number(formData.childAge)) || Number(formData.childAge) <= 0 || Number(formData.childAge) > 15)) {
      tempErrors.childAge = "Please enter a valid child age (1-15)";
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setShowToast(true);
      setFormData({ name: '', phone: '', email: '', childAge: '', message: '' });
      
      // Auto close toast
      setTimeout(() => {
        setShowToast(false);
      }, 5000);
    }
  };

  return (
    <div className="min-h-screen bg-base relative overflow-hidden w-full selection:bg-secondary selection:text-black">
      <GlassFilter />
      
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0038ff0d_1px,transparent_1px),linear-gradient(to_bottom,#0038ff0d_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0"></div>

      {/* Success Toast */}
      {showToast && (
        <div className="fixed top-24 right-6 z-50 animate-fade-up">
          <div className="bg-card border-2 border-secondary rounded-2xl p-5 shadow-2xl flex items-center gap-4 max-w-sm">
            <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center text-secondary font-bold flex-shrink-0 select-none">
              ✓
            </div>
            <div className="font-body">
              <h5 className="font-bold text-slate-900 text-sm">Message Sent!</h5>
              <p className="text-secondary text-xs mt-0.5 font-bold bg-slate-900/10 px-1 rounded">We will call you shortly regarding admissions.</p>
            </div>
            <button
              onClick={() => setShowToast(false)}
              className="text-slate-500 hover:text-slate-900 text-xs pl-2 font-bold outline-none cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Hero Header */}
      <section className="relative py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto z-10 text-center flex flex-col items-center">
        <span className="text-black font-body font-bold text-xs uppercase tracking-widest bg-secondary px-3 py-1 rounded-full border border-black/10 mb-4 shadow-sm">
          Connect with Us
        </span>
        <h1 className="text-5xl md:text-8xl font-display uppercase tracking-tight text-slate-900 mb-6">
          CONTACT US
        </h1>
        <p className="font-body text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed">
          Have queries about fees, syllabus, or school transport? Reach out or fill the form below and our counselor will coordinate.
        </p>
        <SectionDivider center className="mt-8" />
      </section>

      {/* Main Form & details section */}
      <section className="relative z-10 px-6 md:px-12 pb-28 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left: Contact Form */}
          <GlassEffect 
            className="p-8 rounded-3xl border border-white/40 shadow-glow"
            style={{ background: "rgba(255, 255, 255, 0.45)" }}
          >
            <div className="flex flex-col w-full text-left font-body">
              <div className="mb-6">
                <h3 className="font-display text-3xl uppercase text-slate-900 tracking-wide">Inquiry Form</h3>
                <p className="text-slate-500 text-xs mt-1">Get immediate callbacks from admissions coordinator</p>
              </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Your Full Name <span className="text-primary">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Anand Kumar"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition focus:bg-white"
                />
                {errors.name && <p className="text-xs text-red-500 mt-1 font-medium">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Phone Number <span className="text-primary">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="e.g. 7007680668"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition focus:bg-white"
                />
                {errors.phone && <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>}
              </div>

              {/* Email & Child's Age */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. parent@email.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition focus:bg-white"
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                    Child's Age (Years)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="15"
                    value={formData.childAge}
                    onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                    placeholder="e.g. 5"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition focus:bg-white"
                  />
                  {errors.childAge && <p className="text-xs text-red-500 mt-1 font-medium">{errors.childAge}</p>}
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  How can we help you?
                </label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Ask about classrooms, fees structure, or schedules..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition resize-none focus:bg-white"
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <Button type="submit" variant="primary" className="w-full py-3.5">
                  Send Inquiry
                </Button>
              </div>

            </form>
            </div>
          </GlassEffect>

          {/* Right: Contact details and Maps */}
          <div className="flex flex-col space-y-6">
            <GlassEffect 
              className="p-8 rounded-3xl border border-white/40 shadow-glow"
              style={{ background: "rgba(255, 255, 255, 0.45)" }}
            >
              <div className="flex flex-col w-full text-left font-body space-y-8">
                <div className="mb-2">
                  <h3 className="font-display text-3xl uppercase text-slate-900 tracking-wide">Contact Details</h3>
                  <p className="text-slate-500 text-xs mt-1">Open for visits during working hours</p>
                </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 select-none">
                  📍
                </div>
                <div>
                  <h5 className="text-slate-900 font-bold text-sm uppercase tracking-wider">Academy Campus</h5>
                  <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                    NA, Khojwan, Varanasi, Uttar Pradesh, India 221005
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 select-none">
                  📞
                </div>
                <div>
                  <h5 className="text-slate-900 font-bold text-sm uppercase tracking-wider">Phone Calls</h5>
                  <a href="tel:07007680668" className="text-slate-600 text-sm mt-1 block hover:text-primary transition-colors">
                    070076 80668
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 select-none">
                  🕐
                </div>
                <div>
                  <h5 className="text-slate-900 font-bold text-sm uppercase tracking-wider">Office Hours</h5>
                  <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                    Monday – Saturday: 8:00 AM – 11:00 PM <br />
                    <span className="text-slate-500">(Office closed on Sundays & National Holidays)</span>
                  </p>
                </div>
              </div>
            </div>
          </GlassEffect>

            {/* Embedded Google Map */}
            <div className="w-full h-80 rounded-2xl overflow-hidden border border-black/5 shadow-glow relative bg-card">
              <iframe
                title="Google Map Location of Khojwan, Varanasi"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3607.7288602693894!2d82.97746772439564!3d25.28834407764959!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e321bd0ef97b5%3A0xe54d89a7407bc46c!2sKhojwan%2C%20Varanasi%2C%20Uttar%20Pradesh%20221005!5e0!3m2!1sen!2sin!4v1717973000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[30%] hover:grayscale-0 transition-all duration-300"
              />
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Contact;
