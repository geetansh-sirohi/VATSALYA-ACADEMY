"use client";
import React from "react";
import { motion } from "framer-motion";

export type Testimonial = {
  text: string;
  image: string;
  name: string;
  role: string;
};

export const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div className={props.className} style={{ overflow: "hidden" }}>
      <motion.div
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2).fill(0).map((_, index) => (
          <React.Fragment key={index}>
            {props.testimonials.map(({ text, image, name, role }, i) => (
              <div
                key={i}
                className="p-7 rounded-3xl border border-black/8 bg-white shadow-glow max-w-xs w-full flex flex-col gap-4 hover:border-primary/30 transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex gap-1 select-none">
                  {Array(5).fill(0).map((_, s) => (
                    <span key={s} className="text-amber-400 text-sm">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="font-body text-sm text-slate-600 leading-relaxed italic">
                  "{text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 mt-1 border-t border-black/5 pt-4">
                  <img
                    width={40}
                    height={40}
                    src={image}
                    alt={name}
                    className="h-10 w-10 rounded-full object-cover border-2 border-secondary"
                  />
                  <div className="flex flex-col">
                    <div className="font-body font-semibold text-slate-900 text-sm leading-5">
                      {name}
                    </div>
                    <div className="font-body text-xs text-slate-500 leading-5">
                      {role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))]}
      </motion.div>
    </div>
  );
};
