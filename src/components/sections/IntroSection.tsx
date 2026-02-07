"use client";

import { motion } from 'framer-motion';
import { MousePointer2 } from 'lucide-react';

const letterContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const letterAnimation = {
  hidden: { y: 100, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", damping: 12 },
  },
};

export default function IntroSection() {
  const title = "Valentine".split("");

  return (
    <section className="h-screen w-full flex flex-col items-center justify-center relative bg-elegant-gradient text-center px-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="z-10"
      >
        <span className="block text-accent tracking-[0.2em] text-sm md:text-base uppercase mb-4 font-sans">
          A Journey through time
        </span>

        <motion.h1 
          variants={letterContainer}
          initial="hidden"
          animate="show"
          className="text-6xl md:text-9xl font-serif text-foreground mb-6 flex justify-center"
        >
          {title.map((char, index) => (
            <motion.span key={index} variants={letterAnimation}>
              {char}
            </motion.span>
          ))}
        </motion.h1>

        <motion.div 
          initial={{ width: 0 }} 
          animate={{ width: 96 }} 
          transition={{ delay: 1, duration: 1 }}
          className="h-[1px] bg-accent mx-auto mb-6"
        ></motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="text-xl md:text-2xl text-foreground/80 font-serif italic"
        >
          &quot;Every love story is beautiful, but ours is my favorite.&quot;
        </motion.p>
      </motion.div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-accent/50"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <MousePointer2 className="w-6 h-6" />
        </motion.div>
      </motion.div>

      {/* Absolute Decorative Elements */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
        className="absolute top-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      ></motion.div>
      <motion.div 
         animate={{ scale: [1, 1.2, 1], rotate: [0, -5, 0] }}
         transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"
      ></motion.div>
    </section>
  );
}
