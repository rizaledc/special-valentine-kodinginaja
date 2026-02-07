"use client";

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function TheLetter() {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();

    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 bg-paper relative perspective-1000">
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-2xl w-full bg-white p-8 md:p-16 shadow-2xl relative cursor-default"
      >
        {/* Paper texture effect */}
        <div className="absolute inset-0 border border-gray-100 m-2 pointer-events-none transform translate-z-10"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

        <h2 className="text-3xl font-serif text-foreground mb-8 text-center italic transform translate-z-20">My Dearest,</h2>
        
        <div className="font-serif text-lg md:text-xl text-gray-700 space-y-6 leading-relaxed transform translate-z-10">
          <p>
            As I sit here writing this, I find myself struggling to find words that can truly capture what you mean to me.
            Simple phrases seem inadequate to describe the depth of emotion I feel when I look at you.
          </p>
          <p>
            You have brought a warmth into my life that I never knew existed. Like the first rays of dawn breaking through
            a long winter night, you&apos;ve illuminated my world with your kindness, your laughter, and your unwavering love.
          </p>
          <p>
            I promise to cherish you, to honor you, and to walk beside you through whatever life brings our way.
          </p>
        </div>

        <div className="mt-12 text-right transform translate-z-20">
          <p className="font-handwriting text-3xl text-accent transform -rotate-2">With all my love,</p>
          <p className="font-serif text-foreground mt-2">Always Yours</p>
        </div>
      </motion.div>
    </section>
  );
}
