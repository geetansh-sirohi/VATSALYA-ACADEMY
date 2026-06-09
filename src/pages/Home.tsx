import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';
import SectionDivider from '../components/SectionDivider';
import staffPhoto from '../../assets/vatsalya_staff.png';
import prizePhoto from '../../assets/prize_distribution.png';
import { GlassEffect, GlassFilter } from '../components/ui/liquid-glass';
import { TestimonialsColumn } from '../components/ui/testimonials-columns-1';

interface HomeProps {
  onOpenEnroll: () => void;
}

// Custom SVGs for hand-drawn accents matching the raw hero
const ArrowGreenLeft = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-secondary stroke-current overflow-visible" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10,90 C 10,40 40,20 60,50 C 70,65 80,75 95,70" />
    <path d="M80,55 L95,70 L85,85" />
  </svg>
);

const ArrowGreenRight = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full text-secondary stroke-current overflow-visible" fill="none" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M90,10 C 80,60 60,80 40,60 C 20,40 40,20 60,30 C 80,40 70,70 50,80" />
    <path d="M65,75 L50,80 L55,65" />
  </svg>
);

const CircularBadge = () => (
  <div className="relative w-28 h-28 md:w-36 md:h-36 bg-secondary rounded-full flex items-center justify-center shadow-xl rotate-12 hover:scale-105 transition-transform cursor-pointer border-[3px] border-black/5">
    <div className="absolute inset-1 animate-[spin_10s_linear_infinite]">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <path id="circlePath" d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0" fill="none" />
        <text className="text-[9.5px] font-black tracking-[0.18em] uppercase" fill="black">
          <textPath href="#circlePath" startOffset="0%">
            ADMISSIONS OPEN 2025–26 • VATSALYA ACADEMY • 
          </textPath>
        </text>
      </svg>
    </div>
    <div className="absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-10 h-10 text-black stroke-current overflow-visible" fill="none" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20,80 Q 40,50 30,30 T 80,20" />
        <path d="M60,10 L80,20 L70,40" />
      </svg>
    </div>
  </div>
);

export const Home: React.FC<HomeProps> = ({ onOpenEnroll }) => {
  
  const textShadowStyle = {
    textShadow: '1px 1px 0 #001A99, 2px 2px 0 #001A99, 3px 3px 0 #001A99, 4px 4px 0 #001A99, 5px 5px 0 #001A99, 6px 6px 0 #001A99, 7px 7px 0 #001A99, 8px 8px 0 #001A99, 9px 9px 0 #001A99, 10px 10px 0 #001A99'
  };

  return (
    <div className="min-h-screen bg-base relative overflow-x-hidden w-full selection:bg-secondary selection:text-black">
      <GlassFilter />
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-8 pb-20 md:pb-28 px-4 md:px-12 w-full max-w-[1440px] mx-auto z-10">
        
        {/* Subtle Animated Background Mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0038ff0d_1px,transparent_1px),linear-gradient(to_bottom,#0038ff0d_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0"></div>
        <div className="absolute top-1/4 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-secondary/5 rounded-full blur-3xl pointer-events-none" />
 
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full mt-4">
          
          {/* Left Column (Content) */}
          <div className="lg:col-span-7 flex flex-col text-left space-y-6 md:space-y-8">
            <div className="inline-flex items-center">
              <span className="text-black font-body font-bold text-sm uppercase tracking-widest px-3 py-1 bg-secondary rounded-full border border-black/10 shadow-sm">
                Varanasi's Premier Pre-School
              </span>
            </div>
 
            {/* H1 Headings with Staggered Fade-in */}
            <div className="space-y-1 md:space-y-2 select-none">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-[clamp(3rem,8vw,90px)] font-display uppercase tracking-tighter text-white leading-[0.85] m-0 p-0"
                style={textShadowStyle}
              >
                WHERE LITTLE
              </motion.h1>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-[clamp(3.5rem,9vw,100px)] font-display uppercase tracking-tighter text-secondary leading-[0.85] m-0 p-0"
                style={textShadowStyle}
              >
                MINDS
              </motion.h1>
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-[clamp(4rem,10vw,110px)] font-display uppercase tracking-tighter text-white leading-[0.85] m-0 p-0"
                style={textShadowStyle}
              >
                BLOOM.
              </motion.h1>
            </div>
 
            {/* Body */}
            <p className="font-body text-base md:text-lg text-slate-600 max-w-xl leading-relaxed">
              Vatsalya Academy provides a nurturing, joy-filled, and creative environment for children aged 2–12 in the heart of Khojwan, Varanasi. We inspire lifelong learning and discovery.
            </p>
 
            {/* Actions */}
            <div className="flex flex-row gap-4">
              <Button variant="primary" onClick={onOpenEnroll}>
                Enroll Now
              </Button>
              <Button variant="outlined" to="/about">
                Learn More
              </Button>
            </div>
          </div>
          {/* Right Column (Visual Stack & Floating Cards) */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[400px] lg:min-h-[500px] z-30">
            
            {/* Base Illustration Container with glow */}
            <GlassEffect 
              className="relative w-80 h-80 md:w-96 md:h-96 rounded-3xl border border-white/40 shadow-glow p-4"
              style={{ background: "rgba(255, 255, 255, 0.25)" }}
            >
              <img 
                src={staffPhoto} 
                alt="Vatsalya Academy Staff Team" 
                className="w-full h-full object-cover rounded-2xl"
              />
            </GlassEffect>
  
            {/* Interactive Floating Card 1 (Top Left) */}
            <motion.div 
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 md:-left-12 z-30 pointer-events-auto"
            >
              <GlassEffect 
                className="w-36 md:w-44 p-4 rounded-3xl rotate-[-6deg] border border-white/40 hover:rotate-0 hover:scale-105 transition-all duration-300 shadow-glow"
                style={{ background: "rgba(255, 255, 255, 0.45)" }}
              >
                <div className="text-center font-body w-full">
                  <p className="font-display text-2xl md:text-3xl text-primary">{`500+`}</p>
                  <p className="text-[10px] md:text-xs text-slate-600 font-semibold uppercase tracking-wider mt-1">Students Enrolled</p>
                </div>
              </GlassEffect>
            </motion.div>
  
            {/* Interactive Floating Card 2 (Bottom Right) */}
            <motion.div 
              animate={{ y: [0, -18, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-6 -right-6 md:-right-12 z-30 pointer-events-auto"
            >
              <GlassEffect 
                className="w-36 md:w-44 p-4 rounded-3xl rotate-[8deg] border border-white/40 hover:rotate-0 hover:scale-105 transition-all duration-300 shadow-glow"
                style={{ background: "rgba(255, 255, 255, 0.45)" }}
              >
                <div className="text-center font-body w-full">
                  <p className="font-display text-2xl md:text-3xl text-slate-900">{`15+`}</p>
                  <p className="text-[10px] md:text-xs text-slate-600 font-semibold uppercase tracking-wider mt-1">Expert Teachers</p>
                </div>
              </GlassEffect>
            </motion.div>
  
            {/* Floating Card 3 (Middle Right Stats) */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-16 -right-8 z-40 pointer-events-auto hidden md:block"
            >
              <GlassEffect 
                className="p-3 rounded-2xl border border-white/40 hover:scale-105 transition-all duration-300 shadow-glow"
                style={{ background: "rgba(255, 255, 255, 0.45)" }}
              >
                <div className="text-left font-body flex items-center gap-2 w-full">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  <p className="text-[10px] text-slate-800 font-bold uppercase tracking-wider">10+ Years Excellence</p>
                </div>
              </GlassEffect>
            </motion.div>

            {/* Hand-Drawn Arrow Accents */}
            <div className="absolute -bottom-10 -left-10 w-24 h-24 md:w-28 md:h-28 z-20 opacity-80">
              <ArrowGreenLeft />
            </div>
            
            <div className="absolute -top-12 right-0 w-24 h-24 md:w-28 md:h-28 z-20 opacity-80">
              <ArrowGreenRight />
            </div>

            {/* Circular Rotating Badge */}
            <div className="absolute -bottom-16 left-1/4 z-50 pointer-events-auto" style={{ isolation: 'isolate' }}>
              <CircularBadge />
            </div>

          </div>

        </div>
      </section>

      {/* 2. AUTO-SCROLLING MARQUEE */}
      <section className="relative w-full bg-primary py-4 overflow-hidden border-y border-white/10 z-20">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex gap-8 font-body font-bold text-white uppercase text-base md:text-xl tracking-wider select-none">
            {Array(4).fill([
              "Playgroup", "Nursery", "LKG", "UKG", "Class 1–5", "Smart Classrooms", "Activity Classes", "Creative Labs", "Holistic Development"
            ]).flat().map((item, idx) => (
              <span key={idx} className="flex items-center">
                {item}
                <span className="mx-6 text-secondary">•</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ABOUT SNAPSHOT */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left: Illustration with glow */}
          <div className="relative flex justify-center order-2 lg:order-1">
            <div className="relative w-full max-w-lg aspect-square bg-card border border-black/5 rounded-3xl overflow-hidden shadow-glow p-4">
              <img 
                src={prizePhoto} 
                alt="Prize Distribution at Vatsalya Academy" 
                className="w-full h-full object-cover rounded-2xl grayscale-[20%] hover:grayscale-0 transition-all duration-500" 
              />
            </div>
          </div>
 
          {/* Right: Content */}
          <div className="flex flex-col space-y-6 order-1 lg:order-2">
            <div>
              <span className="text-primary font-body font-bold text-xs uppercase tracking-widest block mb-2">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-display uppercase text-slate-900 leading-tight">
                A Decade of Nurturing Young Minds
              </h2>
              <SectionDivider className="mt-4" />
            </div>
 
            <p className="font-body text-slate-600 leading-relaxed">
              Founded in Khojwan, Varanasi, Vatsalya Academy has spent over a decade shaping children's primary years. We believe in providing children with rich, sensory-driven experiences that build neural connections and create joyful school memories.
            </p>
 
            {/* Highlights Rows */}
            <div className="space-y-4 font-body pt-2">
              {[
                { title: "Empathetic, Trained Staff", desc: "Every educator is deeply passionate about child psychology." },
                { title: "Play-Way Curriculum", desc: "Learning alphabets, numbers, and sciences through discovery." },
                { title: "Safe & Sanitized Spaces", desc: "Monitored play zones and highly secure gated campus." }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-primary flex-shrink-0 flex items-center justify-center mt-1 select-none">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-white stroke-current fill-none" strokeWidth="3">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-semibold text-base">{item.title}</h4>
                    <p className="text-slate-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
 
            <div className="pt-4">
              <Button variant="outlined" to="/about" className="group">
                Read Full Story <span className="inline-block transition-transform group-hover:translate-x-1 ml-1">→</span>
              </Button>
            </div>
          </div>
 
        </div>
      </section>
 
      {/* 4. PROGRAMS SECTION */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto border-t border-black/5">
        <div className="text-center flex flex-col items-center mb-16">
          <span className="text-primary font-body font-bold text-xs uppercase tracking-widest mb-2">Age-Appropriate Stages</span>
          <h2 className="text-4xl md:text-5xl font-display uppercase text-slate-900">Our Programs</h2>
          <SectionDivider center className="mt-4" />
        </div>
 
        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1 */}
          <Card className="flex flex-col h-full">
            <div className="w-12 h-12 bg-secondary/15 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-2xl text-primary select-none">🧸</span>
            </div>
            <h3 className="text-2xl font-display uppercase text-slate-900 mb-2">Playgroup</h3>
            <p className="text-primary font-body text-xs font-bold uppercase tracking-wider mb-4">Age 2 – 3 Years</p>
            <p className="font-body text-sm text-slate-600 leading-relaxed mb-8 flex-grow">
              Focuses on fine motor skills, sensory stimulation, social adjustment, and speech development through interactive music and playsets.
            </p>
            <Button variant="secondary" to="/programs" className="w-full">Know More</Button>
          </Card>
 
          {/* Card 2 */}
          <Card className="flex flex-col h-full">
            <div className="w-12 h-12 bg-secondary/15 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-2xl text-primary select-none">🎨</span>
            </div>
            <h3 className="text-2xl font-display uppercase text-slate-900 mb-2">Nursery / LKG / UKG</h3>
            <p className="text-primary font-body text-xs font-bold uppercase tracking-wider mb-4">Age 3 – 5 Years</p>
            <p className="font-body text-sm text-slate-600 leading-relaxed mb-8 flex-grow">
              Prepares children for regular schooling. Focuses on writing, phonics, basic mathematical calculations, and environmental awareness.
            </p>
            <Button variant="secondary" to="/programs" className="w-full">Know More</Button>
          </Card>
 
          {/* Card 3 */}
          <Card className="flex flex-col h-full">
            <div className="w-12 h-12 bg-secondary/15 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-2xl text-primary select-none">✏️</span>
            </div>
            <h3 className="text-2xl font-display uppercase text-slate-900 mb-2">Primary Classes</h3>
            <p className="text-primary font-body text-xs font-bold uppercase tracking-wider mb-4">Class 1 – 5 (Age 5–10)</p>
            <p className="font-body text-sm text-slate-600 leading-relaxed mb-8 flex-grow">
              Rigorous, conceptual subject learning spanning Languages (English, Hindi), Sciences, Mathematics, Social Studies, and Environmental values.
            </p>
            <Button variant="secondary" to="/programs" className="w-full">Know More</Button>
          </Card>
 
          {/* Card 4 */}
          <Card className="flex flex-col h-full">
            <div className="w-12 h-12 bg-secondary/15 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-2xl text-primary select-none">🏆</span>
            </div>
            <h3 className="text-2xl font-display uppercase text-slate-900 mb-2">Co-Curricular</h3>
            <p className="text-primary font-body text-xs font-bold uppercase tracking-wider mb-4">All Ages</p>
            <p className="font-body text-sm text-slate-600 leading-relaxed mb-8 flex-grow">
              Holistic growth sessions spanning yoga, art & crafts, speech, dance, computer basics, and moral science lessons.
            </p>
            <Button variant="secondary" to="/programs" className="w-full">Know More</Button>
          </Card>

        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="bg-card py-20 md:py-28 px-6 md:px-12 w-full border-y border-black/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center flex flex-col items-center mb-16">
            <span className="text-primary font-body font-bold text-xs uppercase tracking-widest mb-2">Institution Standards</span>
            <h2 className="text-4xl md:text-5xl font-display uppercase text-slate-900">Why Vatsalya Academy?</h2>
            <SectionDivider center className="mt-4" />
          </div>
 
          {/* 6-Item Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Experienced Faculty", desc: "Teachers trained in global play-way methodologies with compassionate care approaches." },
              { num: "02", title: "Safe & Secure Campus", desc: "Equipped with CCTV vigilance, gated checkpoints, and child-safe play areas." },
              { num: "03", title: "Holistic Development", desc: "Focuses equally on physical, emotional, social, creative, and academic growth." },
              { num: "04", title: "Smart Classrooms", desc: "Audio-visual learning modules to help children visualize scientific and mathematical concepts easily." },
              { num: "05", title: "Parent–Teacher Engagement", desc: "Frequent meets, reports, and open feedback systems to coordinate child education paths." },
              { num: "06", title: "Affordable Fees", desc: "Elite learning infrastructures and expert staff optimized for community pricing." }
            ].map((tile, idx) => (
              <GlassEffect 
                key={idx} 
                className="rounded-3xl border border-white/40 p-8 flex flex-col space-y-4 hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 shadow-glow"
                style={{ background: "rgba(255, 255, 255, 0.35)" }}
              >
                <div className="flex flex-col space-y-4 w-full text-left">
                  <span className="font-display text-4xl text-primary select-none leading-none">{tile.num}</span>
                  <h4 className="font-body font-bold text-xl text-slate-900">{tile.title}</h4>
                  <p className="font-body text-sm text-slate-600 leading-relaxed">{tile.desc}</p>
                </div>
              </GlassEffect>
            ))}
          </div>
        </div>
      </section>
 
      {/* 6. TESTIMONIALS — infinite scrolling columns */}
      {(() => {
        const allTestimonials = [
          {
            text: "Vatsalya Academy has provided an excellent foundation for Abhishek. The staff is highly cooperative and caring.",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face",
            name: "Rahul Gupta",
            role: "Parent of Abhishek Gupta",
          },
          {
            text: "The teachers are extremely caring. My daughter looks forward to going to school every single morning!",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face",
            name: "Sonia Mishra",
            role: "Parent of Kirti Mishra",
          },
          {
            text: "Excellent combination of studies and physical activity. A very safe and secure environment for our kids.",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face",
            name: "Vikram Singh",
            role: "Parent of Aarav Singh",
          },
          {
            text: "Smart classrooms made a huge difference. We can see clear improvement in language and spelling skills.",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
            name: "Deepa Verma",
            role: "Parent of Yash Verma",
          },
          {
            text: "The play-way curriculum is brilliant. My son learned alphabets and numbers through games — he loves it!",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
            name: "Amit Pandey",
            role: "Parent of Rohan Pandey",
          },
          {
            text: "The school strikes the perfect balance between discipline and creativity. My daughter has flourished here.",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face",
            name: "Priya Tiwari",
            role: "Parent of Ananya Tiwari",
          },
          {
            text: "Parent-teacher meetings are very organized and informative. We always feel included in our child's journey.",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face",
            name: "Suresh Shukla",
            role: "Parent of Divyansh Shukla",
          },
          {
            text: "Fees are very reasonable for the quality of education and facilities provided. Highly recommend this school!",
            image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=80&h=80&fit=crop&crop=face",
            name: "Nisha Yadav",
            role: "Parent of Tanya Yadav",
          },
          {
            text: "The campus is gated and monitored. As a parent, I feel completely at ease knowing my child is safe here.",
            image: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=80&h=80&fit=crop&crop=face",
            name: "Manoj Kumar",
            role: "Parent of Ishaan Kumar",
          },
        ];

        const firstColumn  = allTestimonials.slice(0, 3);
        const secondColumn = allTestimonials.slice(3, 6);
        const thirdColumn  = allTestimonials.slice(6, 9);

        return (
          <section className="py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto overflow-hidden">
            <div className="text-center flex flex-col items-center mb-16">
              <span className="text-primary font-body font-bold text-xs uppercase tracking-widest mb-2">Trusted by Varanasi Families</span>
              <h2 className="text-4xl md:text-5xl font-display uppercase text-slate-900">What Parents Say</h2>
              <SectionDivider center className="mt-4" />
              <p className="font-body text-slate-600 text-base mt-4 max-w-md">
                Hear from the families who trust Vatsalya Academy with their children's brightest years.
              </p>
            </div>

            <div
              className="flex justify-center gap-6 mt-2 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[720px] overflow-hidden"
            >
              <TestimonialsColumn testimonials={firstColumn} duration={18} />
              <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={22} />
              <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={15} />
            </div>
          </section>
        );
      })()}


      {/* 7. CONTACT SNAPSHOT */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto border-t border-black/5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Map Embed (Left) */}
          <div className="lg:col-span-7 w-full h-[350px] md:h-[450px] rounded-3xl overflow-hidden border border-black/5 shadow-glow relative bg-card">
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
 
          {/* Contact Details Card (Right) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div>
              <span className="text-primary font-body font-bold text-xs uppercase tracking-widest block mb-2">Reach Us</span>
              <h2 className="text-4xl md:text-5xl font-display uppercase text-slate-900">Visit Academy</h2>
              <SectionDivider className="mt-4" />
            </div>
 
            <GlassEffect 
              className="space-y-6 rounded-3xl border border-white/40 p-8 shadow-glow"
              style={{ background: "rgba(255, 255, 255, 0.4)" }}
            >
              <div className="space-y-6 w-full text-left">
                {/* Row 1 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 select-none">
                    📍
                  </div>
                  <div className="font-body">
                    <h4 className="text-slate-900 font-semibold text-sm uppercase tracking-wider">Address</h4>
                    <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                      NA, Khojwan, Varanasi, Uttar Pradesh, India 221005
                    </p>
                  </div>
                </div>
    
                {/* Row 2 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 select-none">
                    📞
                  </div>
                  <div className="font-body">
                    <h4 className="text-slate-900 font-semibold text-sm uppercase tracking-wider">Phone Call</h4>
                    <a href="tel:07007680668" className="text-slate-600 text-sm mt-1 block hover:text-primary transition-colors">
                      070076 80668
                    </a>
                  </div>
                </div>
    
                {/* Row 3 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 select-none">
                    🕐
                  </div>
                  <div className="font-body">
                    <h4 className="text-slate-900 font-semibold text-sm uppercase tracking-wider">Hours</h4>
                    <p className="text-slate-600 text-sm mt-1">
                      Monday – Saturday: 8:00 AM – 11:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </GlassEffect>
 
            <div className="pt-2 flex flex-col sm:flex-row gap-4">
              <Button variant="outlined" to="/contact" className="w-full sm:w-auto">Get Directions</Button>
            </div>
          </div>
 
        </div>
      </section>

    </div>
  );
};

export default Home;
