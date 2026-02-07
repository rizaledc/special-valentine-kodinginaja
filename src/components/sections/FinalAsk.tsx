"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function FinalAsk() {
  const [isYes, setIsYes] = useState(false);
  const [noCount, setNoCount] = useState(0);

  const handleNoHover = () => {
    setNoCount(prev => prev + 1);
  };

  const handleYesClick = () => {
    setIsYes(true);
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const random = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // since particles fall down, start a bit higher than random
      confetti({ ...defaults, particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  const noButtonText = [
    "No", "Are you sure?", "Really?", "Think again!", "Last chance!", "Pretty please?", "Okay fine..."
  ];

  return (
    <section className="h-screen w-full flex items-center justify-center bg-elegant-gradient relative overflow-hidden">
        
       {/* Floating Hearts Background */}
       {[...Array(15)].map((_, i) => (
        <motion.div
           key={i}
           initial={{ 
             opacity: 0, 
             y: "110vh", 
             x: Math.random() * 100 + "vw", 
             scale: Math.random() * 0.5 + 0.5 
           }}
           animate={{ 
             opacity: [0, 1, 0], 
             y: "-10vh", 
             rotate: Math.random() * 360 
            }}
           transition={{ 
             duration: Math.random() * 10 + 10, 
             repeat: Infinity, 
             delay: Math.random() * 10,
             ease: "linear"
            }}
           className="absolute text-accent/10 pointer-events-none"
        >
          <Heart className="fill-current w-12 h-12" />
        </motion.div>
       ))}

      <div className="text-center z-10 px-4">
        {isYes ? (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="flex flex-col items-center"
          >
             <div className="relative">
                <Heart className="w-40 h-40 text-accent fill-current animate-pulse-slow" />
                <motion.div 
                   initial={{ scale: 0 }}
                   animate={{ scale: 1.5, opacity: 0 }}
                   transition={{ repeat: Infinity, duration: 2 }}
                   className="absolute inset-0 bg-accent rounded-full -z-10"
                />
             </div>
             <h2 className="text-5xl md:text-7xl font-serif text-foreground mt-8 mb-4">Forever & Always</h2>
             <p className="text-2xl text-foreground/70 font-serif italic">My Heart is Yours.</p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-5xl md:text-7xl font-serif text-foreground mb-16 leading-tight">
              Will you be my<br/><span className="text-accent italic">Valentine?</span>
            </h2>
            
            <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
              <button 
                onClick={handleYesClick}
                className="px-10 py-4 bg-foreground text-white rounded-sm font-serif text-xl hover:bg-accent transition-colors duration-300 shadow-xl tracking-wider uppercase"
              >
                Yes, I will
              </button>
              
              <motion.button
                onMouseEnter={handleNoHover}
                animate={noCount > 0 ? { x: Math.random() * 200 - 100, y: Math.random() * 200 - 100 } : {}}
                className="px-10 py-4 border border-foreground text-foreground rounded-sm font-serif text-xl hover:bg-foreground/5 transition-colors duration-300 tracking-wider uppercase"
              >
                {noButtonText[Math.min(noCount, noButtonText.length - 1)]}
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
