import React from 'react';
import Card from '../components/Card';
import SectionDivider from '../components/SectionDivider';
import teachersTeam from '../assets/teachers_team.png';
import { GlassEffect, GlassFilter } from '../components/ui/liquid-glass';

export const About: React.FC = () => {
  const team = [
    { name: "Maria", role: "Pre-School Instructor (Playgroup)", specialty: "Early Motor Skills & Speech", color: "border-primary/25" },
    { name: "Anya", role: "Early Childhood Educator (Nursery)", specialty: "Phonics & Sensory Play", color: "border-secondary/25" },
    { name: "Priya", role: "Senior Primary Coordinator", specialty: "Mathematics & Languages", color: "border-primary/25" },
    { name: "Sarah", role: "Activity & Arts Specialist", specialty: "Yoga, Crafts & Drama", color: "border-secondary/25" },
  ];

  return (
    <div className="min-h-screen bg-base relative overflow-hidden w-full select-none selection:bg-secondary selection:text-black">
      <GlassFilter />
      
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0038ff0d_1px,transparent_1px),linear-gradient(to_bottom,#0038ff0d_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0"></div>

      {/* 1. ABOUT HERO */}
      <section className="relative py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto z-10 text-center flex flex-col items-center">
        <span className="text-black font-body font-bold text-xs uppercase tracking-widest bg-secondary px-3 py-1 rounded-full border border-black/10 mb-4 shadow-sm">
          About Vatsalya Academy
        </span>
        <h1 className="text-5xl md:text-8xl font-display uppercase tracking-tight text-slate-900 mb-6">
          NURTURING SINCE 2015
        </h1>
        <p className="font-body text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed">
          In Varanasi, we are dedicated to setting milestones in early childhood and primary schooling. Our approach aligns educational research with creative arts.
        </p>
        <SectionDivider center className="mt-8" />
      </section>

      {/* 2. EDITORIAL STORY SECTIONS */}
      <section className="py-12 md:py-20 px-6 md:px-12 max-w-[1440px] mx-auto z-10 relative space-y-24">
        
        {/* Section 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-primary font-body text-xs font-bold uppercase tracking-wider">01 / FOUNDATION</span>
            <h3 className="text-3xl font-display uppercase text-slate-900">The Spark of Creativity</h3>
            <p className="font-body text-sm md:text-base text-slate-600 leading-relaxed">
              Vatsalya Academy was founded with a single mission: to redefine the school experience. Instead of rote learning, we wanted to build a sanctuary where young children explore naturally. Starting as a small nursery project, we expanded to a comprehensive primary institution because of parent trust and excellent results in children's intellectual milestones.
            </p>
          </div>
          <GlassEffect 
            className="w-full aspect-[16/10] border border-white/40 rounded-3xl p-2 shadow-glow"
            style={{ background: "rgba(255, 255, 255, 0.25)" }}
          >
            <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-primary/30 to-secondary/10 flex items-center justify-center font-display text-white text-2xl md:text-3xl uppercase">
              FOUNDED IN KHOJWAN
            </div>
          </GlassEffect>
        </div>

        {/* Section 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center lg:flex-row-reverse">
          <GlassEffect 
            className="w-full aspect-[16/10] border border-white/40 rounded-3xl p-2 shadow-glow lg:order-2"
            style={{ background: "rgba(255, 255, 255, 0.25)" }}
          >
            <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-secondary/20 to-primary/10 flex items-center justify-center font-display text-white text-2xl md:text-3xl uppercase">
              ACTIVE DISCOVERY
            </div>
          </GlassEffect>
          <div className="space-y-4 lg:order-1">
            <span className="text-primary font-body text-xs font-bold uppercase tracking-wider">02 / EDUCATION PATH</span>
            <h3 className="text-3xl font-display uppercase text-slate-900">How We Guide Growth</h3>
            <p className="font-body text-sm md:text-base text-slate-600 leading-relaxed">
              We employ a blended methodology. Integrating elements of Play-Way techniques with CBSE-aligned foundations ensures that classes 1–5 transition comfortably into analytical thinking, reading fluency, and logical deduction. The curriculum is updated annually to include modern environmental concepts and computational logic basics.
            </p>
          </div>
        </div>

        {/* Section 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <span className="text-primary font-body text-xs font-bold uppercase tracking-wider">03 / SOCIAL VALUES</span>
            <h3 className="text-3xl font-display uppercase text-slate-900">A Varanasi Heritage</h3>
            <p className="font-body text-sm md:text-base text-slate-600 leading-relaxed">
              Situated in Varanasi, we deeply integrate moral and spiritual heritage with modern sciences. Children are taught the values of empathy, social cooperation, and national unity alongside their daily language, mathematics, and co-curricular programs.
            </p>
          </div>
          <GlassEffect 
            className="w-full aspect-[16/10] border border-white/40 rounded-3xl p-2 shadow-glow"
            style={{ background: "rgba(255, 255, 255, 0.25)" }}
          >
            <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-primary/10 via-tertiary/40 to-secondary/10 flex items-center justify-center font-display text-white text-2xl md:text-3xl uppercase">
              HOLISTIC DEVELOPMENT
            </div>
          </GlassEffect>
        </div>

      </section>

      {/* 3. MISSION, VISION, VALUES */}
      <section className="bg-card py-20 px-6 md:px-12 w-full border-y border-black/5 my-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <GlassEffect 
            className="rounded-3xl border border-white/40 p-8 flex flex-col space-y-4 shadow-glow"
            style={{ background: "rgba(255, 255, 255, 0.45)" }}
          >
            <div className="flex flex-col space-y-4 w-full text-left">
              <div className="text-3xl select-none">🎯</div>
              <h4 className="font-display text-2xl uppercase text-slate-900">Our Mission</h4>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                To ignite curiosity, encourage independent deduction, and establish a love for learning in young minds using experiential, child-focused teaching frameworks.
              </p>
            </div>
          </GlassEffect>

          <GlassEffect 
            className="rounded-3xl border border-white/40 p-8 flex flex-col space-y-4 shadow-glow"
            style={{ background: "rgba(255, 255, 255, 0.45)" }}
          >
            <div className="flex flex-col space-y-4 w-full text-left">
              <div className="text-3xl select-none">👁️‍🗨️</div>
              <h4 className="font-display text-2xl uppercase text-slate-900">Our Vision</h4>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                To raise a generation of empathetic, logical, and highly creative individuals who excel academically and contribute positively to society.
              </p>
            </div>
          </GlassEffect>

          <GlassEffect 
            className="rounded-3xl border border-white/40 p-8 flex flex-col space-y-4 shadow-glow"
            style={{ background: "rgba(255, 255, 255, 0.45)" }}
          >
            <div className="flex flex-col space-y-4 w-full text-left">
              <div className="text-3xl select-none">💎</div>
              <h4 className="font-display text-2xl uppercase text-slate-900">Our Values</h4>
              <p className="font-body text-sm text-slate-600 leading-relaxed">
                Compassion, safety first, absolute transparency with parents, scientific temperament, and respecting the unique pace of every single student.
              </p>
            </div>
          </GlassEffect>

        </div>
      </section>

      {/* 4. TEAM SECTION */}
      <section className="py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto z-10 relative">
        <div className="text-center flex flex-col items-center mb-16">
          <span className="text-primary font-body font-bold text-xs uppercase tracking-widest mb-2">Our Educators</span>
          <h2 className="text-4xl md:text-5xl font-display uppercase text-slate-900">Meet Our Teachers</h2>
          <SectionDivider center className="mt-4" />
        </div>

        {/* Group portrait image */}
        <GlassEffect 
          className="max-w-3xl mx-auto rounded-3xl border border-white/40 shadow-glow mb-16 p-4"
          style={{ background: "rgba(255, 255, 255, 0.25)" }}
        >
          <img 
            src={teachersTeam} 
            alt="Vatsalya Academy Team (Maria, Anya, Priya, Sarah)" 
            className="w-full h-auto rounded-2xl" 
          />
        </GlassEffect>

        {/* Cards mapping to names from image */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((teacher) => (
            <GlassEffect 
              key={teacher.name} 
              className={`border-2 ${teacher.color} rounded-3xl p-6 flex flex-col justify-between h-full shadow-glow hover:-translate-y-1 transition-all duration-300`}
              style={{ background: "rgba(255, 255, 255, 0.45)" }}
            >
              <div className="flex flex-col justify-between h-full w-full text-left font-body">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-xl font-bold text-primary select-none">
                    {teacher.name[0]}
                  </div>
                  <div>
                    <h4 className="font-display text-2xl uppercase tracking-wide text-slate-900">{teacher.name}</h4>
                    <p className="text-primary text-xs font-bold uppercase tracking-wider mt-0.5">{teacher.role}</p>
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed pt-2">
                    Specializes in: <span className="text-slate-800 font-semibold">{teacher.specialty}</span>
                  </p>
                </div>
                <div className="pt-6 text-[10px] text-slate-400 tracking-widest uppercase">
                  Qualified Instructor
                </div>
              </div>
            </GlassEffect>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;
