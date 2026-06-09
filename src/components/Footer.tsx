import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-card text-slate-800 border-t border-black/5 overflow-hidden">
      
      {/* Wave Decorative Overlay */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-primary opacity-20 pointer-events-none" />

      {/* Main Footer Container */}
      <div className="max-w-[1440px] mx-auto px-6 py-16 md:px-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Logo & Vision Column */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center gap-1.5 select-none">
              <span className="font-display text-3xl tracking-tight text-slate-900">
                VATSALYA
              </span>
              <span className="bg-primary text-white font-display text-sm px-2 py-0.5 rounded-full rotate-2 shadow-glow">
                ACADEMY
              </span>
            </div>
            <p className="font-body text-slate-500 text-xs tracking-wider leading-none">
              वात्सल्य एकेडमी • KHOJWAN, VARANASI
            </p>
            <p className="font-body text-sm text-slate-600 leading-relaxed pt-2">
              Nurturing little minds and inspiring future leaders through creative, hands-on learning and child-centric education in the holy city of Varanasi.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col space-y-4 font-body">
            <h4 className="font-display text-lg tracking-wider text-primary uppercase">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {['Home', 'About', 'Programs', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="hover:text-primary hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Programs Column */}
          <div className="flex flex-col space-y-4 font-body">
            <h4 className="font-display text-lg tracking-wider text-primary uppercase">Our Programs</h4>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {['Playgroup (Age 2-3)', 'Nursery / LKG / UKG', 'Primary Classes (1-5)', 'Activity & Co-Curricular'].map((item) => (
                <li key={item}>
                  <Link
                    to="/programs"
                    className="hover:text-primary hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours Column */}
          <div className="flex flex-col space-y-4 font-body">
            <h4 className="font-display text-lg tracking-wider text-primary uppercase">Contact Academy</h4>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <span className="text-primary select-none pt-0.5">📍</span>
                <span>NA, Khojwan, Varanasi, Uttar Pradesh, India 221005</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary select-none">📞</span>
                <a href="tel:07007680668" className="hover:text-primary transition-colors">
                  070076 80668
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-primary select-none">🕐</span>
                <span>Mon – Sat: 8:00 AM – 11:00 PM</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-black/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-body gap-4">
          <p>© {currentYear} Vatsalya Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-800 cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-slate-800 cursor-pointer transition">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
