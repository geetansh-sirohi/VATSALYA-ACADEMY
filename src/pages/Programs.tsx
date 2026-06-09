import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import SectionDivider from '../components/SectionDivider';
import { GlassEffect, GlassFilter } from '../components/ui/liquid-glass';

interface ProgramItem {
  id: number;
  title: string;
  ageRange: string;
  timings: string;
  fees: string;
  icon: string;
  summary: string;
  curriculum: string[];
  materials: string[];
}

export const Programs: React.FC = () => {
  const [openAccordionId, setOpenAccordionId] = useState<number | null>(null);

  const programsData: ProgramItem[] = [
    {
      id: 1,
      title: "Playgroup",
      ageRange: "2 – 3 Years",
      timings: "9:00 AM – 11:30 AM (Monday - Friday)",
      fees: "₹1,200 – ₹1,500 / Month",
      icon: "🧸",
      summary: "A joyful transition space focusing on sensory learning, motor coordination, and initial verbal communication.",
      curriculum: [
        "Sensory integration games (sand, water, clay modeling)",
        "Fine motor skill acceleration (blocks, sorting, threading)",
        "Speech induction via rhymes, songs, and picture association",
        "Socialization, taking turns, and emotional comfort coaching",
        "Outdoor sandbox play and physical agility routines"
      ],
      materials: ["Soft playsets", "Educational wooden blocks", "Audio-visual rhyme pads"]
    },
    {
      id: 2,
      title: "Nursery / LKG / UKG",
      ageRange: "3 – 5 Years",
      timings: "8:30 AM – 12:30 PM (Monday - Saturday)",
      fees: "₹1,500 – ₹2,000 / Month",
      icon: "🎨",
      summary: "Comprehensive early foundation stage introducing formal reading, writing, numbers, and creative self-expression.",
      curriculum: [
        "Alphabet writing drills and phonics matching",
        "Number writing, counting up to 100, and simple visual additions",
        "Basic science concepts (seasons, plants, domestic animals)",
        "Storytelling sessions to foster active comprehension and vocabulary",
        "Pencil grip development, cutting safely, and drawing outlines",
        "Hindi alphabets (swar and vyanjan) introduction"
      ],
      materials: ["Phonics reading charts", "Individual sketchbooks", "Devanagari writing boards"]
    },
    {
      id: 3,
      title: "Primary Classes (Class 1–5)",
      ageRange: "5 – 10 Years",
      timings: "8:00 AM – 1:30 PM (Monday - Saturday)",
      fees: "₹2,000 – ₹2,800 / Month",
      icon: "✏️",
      summary: "In-depth conceptual academic education aligning with standard school systems, emphasizing logical thinking and subjects core.",
      curriculum: [
        "Languages: English Grammar, Prose & Hindi Literature drills",
        "Mathematics: Multiplications, divisions, fractions, and word problems",
        "Environmental Studies (EVS) transforming to Science & Social Sciences",
        "Computer basics lab (typing, paints, MS Office introduction)",
        "Weekly speech, debate, spelling bees, and written exams",
        "Moral values and community service orientation"
      ],
      materials: ["Standard textbooks", "Science observation kits", "Computer system terminals"]
    },
    {
      id: 4,
      title: "Co-Curricular & Activities",
      ageRange: "All Students (2 – 12 Years)",
      timings: "3:00 PM – 5:00 PM (Alternating Days)",
      fees: "Included in standard program fee / Add-ons at ₹500/Month",
      icon: "🏆",
      summary: "Dedicated creative modules focusing on physical balance, arts, performance skills, and cultural exposure.",
      curriculum: [
        "Kid-friendly Yoga poses and physical breathing guidelines",
        "Classical/Modern dance routines and vocal music training",
        "Drawing, painting, crafts, and waste-material recycling workshops",
        "Elocution, drama, stage confidence, and script recital classes",
        "Basic self-defense maneuvers and athletic game training"
      ],
      materials: ["Yoga mats", "Watercolors & easel sets", "Recycling crafts supply bags"]
    }
  ];

  const toggleAccordion = (id: number) => {
    setOpenAccordionId(openAccordionId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-base relative overflow-hidden w-full selection:bg-secondary selection:text-black">
      <GlassFilter />
      
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0038ff0d_1px,transparent_1px),linear-gradient(to_bottom,#0038ff0d_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0"></div>

      {/* Hero Header */}
      <section className="relative py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto z-10 text-center flex flex-col items-center">
        <span className="text-black font-body font-bold text-xs uppercase tracking-widest bg-secondary px-3 py-1 rounded-full border border-black/10 mb-4 shadow-sm">
          Academic Offerings
        </span>
        <h1 className="text-5xl md:text-8xl font-display uppercase tracking-tight text-slate-900 mb-6">
          OUR PROGRAMS
        </h1>
        <p className="font-body text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed">
          Explore our developmentally structured curriculums designed to grow alongside your child. We provide balance between standard academics and active creative arts.
        </p>
        <SectionDivider center className="mt-8" />
      </section>

      {/* Programs List */}
      <section className="py-12 pb-24 px-6 md:px-12 max-w-[1000px] mx-auto z-10 relative space-y-8">
        {programsData.map((program) => (
          <GlassEffect 
            key={program.id} 
            className="overflow-hidden border border-white/40 shadow-glow rounded-3xl p-6 hover:-translate-y-1 transition-all duration-300"
            style={{ background: "rgba(255, 255, 255, 0.45)" }}
          >
            <div className="flex flex-col w-full text-left font-body">
              {/* Header part */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-black/5 w-full">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl select-none text-primary">
                    {program.icon}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl md:text-3xl uppercase text-slate-900 tracking-wide">{program.title}</h3>
                    <p className="text-primary text-xs font-bold uppercase tracking-wider mt-1">{program.ageRange}</p>
                  </div>
                </div>
                <div className="flex flex-col text-left md:text-right gap-1">
                  <span className="text-xs text-slate-400 uppercase tracking-widest">Est. Timings</span>
                  <span className="text-slate-800 text-sm font-semibold">{program.timings}</span>
                </div>
              </div>

              {/* Content summary */}
              <div className="py-6 w-full">
                <p className="text-slate-700 text-sm md:text-base leading-relaxed">
                  {program.summary}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 text-xs text-slate-600">
                  <div>
                    <span className="font-bold text-slate-400 uppercase block mb-1">Monthly Tuition Fee</span>
                    <span className="text-primary text-sm font-bold">{program.fees}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-400 uppercase block mb-1">Supplies Provided</span>
                    <span className="text-slate-800 text-sm font-semibold">{program.materials.join(', ')}</span>
                  </div>
                </div>
              </div>

              {/* Accordion Expand/Collapse for Syllabus */}
              <div className="border-t border-black/5 pt-4 w-full">
                <button
                  onClick={() => toggleAccordion(program.id)}
                  className="w-full flex items-center justify-between py-2 text-sm text-primary font-bold uppercase tracking-wider hover:text-slate-900 transition duration-300 outline-none cursor-pointer"
                >
                  <span>{openAccordionId === program.id ? 'Hide Syllabus Details' : 'View Syllabus Details'}</span>
                  <svg
                    viewBox="0 0 24 24"
                    className={`w-5 h-5 stroke-current fill-none transition-transform duration-300 ${
                      openAccordionId === program.id ? 'rotate-180' : 'rotate-0'
                    }`}
                    strokeWidth="3"
                  >
                    <path d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {openAccordionId === program.id && (
                  <div className="mt-4 pb-4 space-y-3 pl-2 border-l-2 border-primary animate-fade-up">
                    <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest block mb-2">Detailed Curricular Benchmarks</span>
                    {program.curriculum.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                        <p className="text-slate-600 text-sm leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </GlassEffect>
        ))}
      </section>

    </div>
  );
};

export default Programs;
