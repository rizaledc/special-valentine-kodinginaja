"use client";

import { motion } from 'framer-motion';

export default function Quote() {
  return (
    <section className="h-[60vh] flex items-center justify-center bg-foreground text-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="max-w-4xl text-center px-8 z-10"
      >
        <span className="text-6xl md:text-8xl font-serif text-gold block mb-[-2rem] opacity-50">&ldquo;</span>
        <blockquote className="text-4xl md:text-6xl font-serif leading-tight">
          You are my favorite notification.
        </blockquote>
        <span className="text-6xl md:text-8xl font-serif text-gold block mt-8 opacity-50">&rdquo;</span>
      </motion.div>
    </section>
  );
}
