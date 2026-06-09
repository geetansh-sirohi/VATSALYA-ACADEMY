import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Button from './Button';
import { GlassEffect, GlassFilter } from './ui/liquid-glass';

interface NavbarProps {
  onOpenEnroll: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnroll }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <>
      <GlassFilter />
      <nav className="sticky top-4 z-50 px-4 md:px-8 max-w-[1440px] mx-auto w-full select-none">
        <GlassEffect
          className="w-full rounded-2xl md:rounded-full px-6 py-4 border border-white/40 shadow-glow"
          style={{ background: "rgba(255, 255, 255, 0.3)" }}
        >
          <div className="flex items-center justify-between w-full">
            
            {/* Logo Left */}
            <Link to="/" className="flex flex-col group select-none relative z-50">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-2xl md:text-3xl tracking-tight text-slate-900 transition-all group-hover:text-primary">
                  VATSALYA
                </span>
                <span className="bg-primary text-white font-display text-xs md:text-sm px-2.5 py-0.5 rounded-full rotate-2 shadow-glow">
                  ACADEMY
                </span>
              </div>
              <span className="font-body text-[10px] md:text-xs text-primary font-bold tracking-wide leading-none mt-1">
                वात्सल्य एकेडमी • KHOJWAN
              </span>
            </Link>

            {/* Links Center (Desktop) */}
            <div className="hidden md:flex items-center gap-2 font-body text-sm font-medium relative z-50">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative px-4 py-1.5 rounded-full text-slate-700 hover:text-slate-900 transition-all duration-300 ${
                    isActive(link.path) 
                      ? 'bg-primary/10 text-primary font-bold shadow-sm' 
                      : 'hover:bg-black/5'
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <span className="absolute -bottom-1.5 left-4 right-4 h-[3px] bg-secondary rounded-full" />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA Right (Desktop) */}
            <div className="hidden md:block relative z-50">
              <Button variant="primary" onClick={onOpenEnroll}>
                Enroll Now
              </Button>
            </div>

            {/* Mobile Menu Button (Hamburger) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-slate-800 hover:text-black p-2 rounded-full hover:bg-black/5 transition relative z-50"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? (
                <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-current fill-none" strokeWidth="2.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-current fill-none" strokeWidth="2.5">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </GlassEffect>

        {/* Mobile Drawer (Slides from Right) */}
        <div
          className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          {/* Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Body */}
          <div
            className={`absolute top-0 right-0 bottom-0 w-[280px] bg-white/90 backdrop-blur-lg border-l border-white/20 p-6 flex flex-col transition-transform duration-300 transform shadow-2xl ${
              isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="flex justify-end mb-8">
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-500 hover:text-slate-900 p-2 rounded-full hover:bg-black/5 transition"
                aria-label="Close Navigation Menu"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-current fill-none" strokeWidth="2.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex flex-col gap-6 font-body text-lg font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`py-2 text-slate-600 hover:text-slate-900 transition-colors duration-300 border-b border-black/5 flex items-center justify-between ${
                    isActive(link.path) ? 'text-primary font-bold' : ''
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive(link.path) && (
                    <span className="w-2.5 h-2.5 bg-secondary rounded-full shadow-glow-lime animate-pulse" />
                  )}
                </Link>
              ))}
            </div>

            <div className="mt-auto pt-8">
              <Button
                variant="primary"
                className="w-full py-3"
                onClick={() => {
                  setIsOpen(false);
                  onOpenEnroll();
                }}
              >
                Enroll Now
              </Button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
