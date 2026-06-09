import React, { useState } from 'react';
import Card from '../components/Card';
import SectionDivider from '../components/SectionDivider';

interface GalleryItem {
  id: number;
  category: 'classrooms' | 'events' | 'activities' | 'sports';
  title: string;
  imgUrl: string;
}

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const galleryData: GalleryItem[] = [
    {
      id: 1,
      category: 'classrooms',
      title: "Interactive Smart Classroom",
      imgUrl: "https://picsum.photos/id/367/800/600"
    },
    {
      id: 2,
      category: 'activities',
      title: "Color Painting Workshop",
      imgUrl: "https://picsum.photos/id/342/800/600"
    },
    {
      id: 3,
      category: 'sports',
      title: "Annual Sandbox Play Day",
      imgUrl: "https://picsum.photos/id/984/800/600"
    },
    {
      id: 4,
      category: 'events',
      title: "Cultural Annual Fest",
      imgUrl: "https://picsum.photos/id/484/800/600"
    },
    {
      id: 5,
      category: 'classrooms',
      title: "Reading & Writing Desk Setup",
      imgUrl: "https://picsum.photos/id/1062/800/600"
    },
    {
      id: 6,
      category: 'sports',
      title: "Agility Obstacle Course",
      imgUrl: "https://picsum.photos/id/982/800/600"
    },
    {
      id: 7,
      category: 'activities',
      title: "Clay Modeling & Crafting",
      imgUrl: "https://picsum.photos/id/445/800/600"
    },
    {
      id: 8,
      category: 'events',
      title: "Varanasi Heritage Assembly",
      imgUrl: "https://picsum.photos/id/973/800/600"
    }
  ];

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'classrooms', label: 'Classrooms' },
    { id: 'events', label: 'Events' },
    { id: 'activities', label: 'Activities' },
    { id: 'sports', label: 'Sports' }
  ];

  const filteredData = activeFilter === 'all' 
    ? galleryData 
    : galleryData.filter(item => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-base relative overflow-hidden w-full selection:bg-secondary selection:text-black">
      
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0038ff0d_1px,transparent_1px),linear-gradient(to_bottom,#0038ff0d_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0"></div>

      {/* Hero Header */}
      <section className="relative py-20 md:py-28 px-6 md:px-12 max-w-[1440px] mx-auto z-10 text-center flex flex-col items-center">
        <span className="text-black font-body font-bold text-xs uppercase tracking-widest bg-secondary px-3 py-1 rounded-full border border-black/10 mb-4 shadow-sm">
          Moments & Activities
        </span>
        <h1 className="text-5xl md:text-8xl font-display uppercase tracking-tight text-slate-900 mb-6">
          PHOTO GALLERY
        </h1>
        <p className="font-body text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed">
          Take a look inside the daily life of Vatsalya Academy. From smart classrooms to our annual sports meet and sensory activities.
        </p>
        <SectionDivider center className="mt-8" />
      </section>

      {/* Filter Tabs */}
      <section className="relative z-10 flex flex-wrap justify-center gap-3 px-6 pb-12 max-w-[800px] mx-auto font-body">
        {categories.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id)}
            className={`px-5 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 outline-none cursor-pointer border ${
              activeFilter === tab.id
                ? 'bg-primary text-white border-primary shadow-glow'
                : 'bg-elevated text-slate-600 hover:text-slate-950 border-black/5'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </section>

      {/* CSS Masonry / Grid */}
      <section className="relative z-10 px-6 md:px-12 pb-28 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredData.map((item) => (
            <Card
              key={item.id}
              hoverGlow={true}
              className="p-3 bg-card border border-black/5 rounded-2xl relative overflow-hidden group cursor-pointer aspect-square"
            >
              {/* Image element */}
              <div className="w-full h-full rounded-xl overflow-hidden relative">
                <img
                  src={item.imgUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 rounded-xl"
                />
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-secondary text-[10px] font-bold uppercase tracking-wider mb-1 font-body">
                    {item.category}
                  </span>
                  <h4 className="font-display text-xl uppercase leading-tight text-white">
                    {item.title}
                  </h4>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-20 text-slate-400 font-body">
            No images found in this category.
          </div>
        )}
      </section>

    </div>
  );
};

export default Gallery;
