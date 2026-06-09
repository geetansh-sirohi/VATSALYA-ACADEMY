import React from 'react';
import Button from './Button';

interface AdmissionBannerProps {
  onOpenEnroll: () => void;
}

export const AdmissionBanner: React.FC<AdmissionBannerProps> = ({ onOpenEnroll }) => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-primary to-tertiary text-white py-16 px-6 md:px-12 text-center">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-72 h-72 bg-primary/30 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-4xl mx-auto flex flex-col items-center z-10">
        
        {/* Badge */}
        <span className="bg-secondary text-black font-body font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 shadow-glow-lime">
          Academic Year 2025–26
        </span>

        {/* H2 Title */}
        <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tight mb-4">
          Admissions Are Now Open
        </h2>

        {/* Subtext */}
        <p className="font-body text-base md:text-lg text-white/80 max-w-xl mb-8 leading-relaxed">
          Unlock your child's creative and analytical potential. Secure a seat in Varanasi's premier institution where children learn through play and discovery.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="inverted" onClick={onOpenEnroll}>
            Apply Now
          </Button>
          <a href="tel:07007680668" className="w-full sm:w-auto">
            <Button variant="outlined" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-primary transition-colors border-2 px-6 py-2" ariaLabel="Call Admissions Office">
              Call Us: 070076 80668
            </Button>
          </a>
        </div>

      </div>
    </section>
  );
};

export default AdmissionBanner;
