"use client";

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const photos = [
  { id: 1, title: 'Our First Date', col: 1, src: '/images/photo1.webp' },
  { id: 2, title: 'Adventures', col: 2, src: '/images/photo2.webp' },
  { id: 3, title: 'Lazy Sundays', col: 3, src: '/images/photo3.webp' },
  { id: 4, title: 'Celebrations', col: 1, src: '/images/photo4.webp' },
  { id: 5, title: 'Just Us', col: 2, src: '/images/photo5.webp' },
  { id: 6, title: 'Forever', col: 3, src: '/images/photo6.webp' },
  { id: 7, title: 'Coffee Dates', col: 1, src: '/images/photo7.webp' },
  { id: 8, title: 'Late Nights', col: 2, src: '/images/photo8.webp' },
  { id: 9, title: 'Road Trips', col: 3, src: '/images/photo9.webp' },
];

export default function PhotoGallery() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const col1 = photos.filter(p => p.col === 1);
  const col2 = photos.filter(p => p.col === 2);
  const col3 = photos.filter(p => p.col === 3);

  return (
    <section ref={containerRef} className="min-h-screen py-20 px-4 md:px-20 bg-background overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16 relative z-10"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Captured Moments</h2>
          <p className="text-accent italic font-serif">Fragments of our beautiful chaos</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1 */}
          <motion.div style={{ y: y1 }} className="flex flex-col gap-8">
            {col1.map((photo, index) => (
               <PhotoCard key={photo.id} photo={photo} index={index} />
            ))}
          </motion.div>

          {/* Column 2 */}
          <motion.div style={{ y: y2 }} className="flex flex-col gap-8 md:pt-20">
            {col2.map((photo, index) => (
               <PhotoCard key={photo.id} photo={photo} index={index} />
            ))}
          </motion.div>

          {/* Column 3 */}
          <motion.div style={{ y: y3 }} className="flex flex-col gap-8 md:pt-10">
            {col3.map((photo, index) => (
               <PhotoCard key={photo.id} photo={photo} index={index} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PhotoCard({ photo, index }: { photo: any, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05 }}
      className="relative group overflow-hidden rounded-sm shadow-xl aspect-[3/4] bg-white p-2"
    >
      <div className="w-full h-full bg-gray-100 relative overflow-hidden">
          {/* Real Image */}
          <img 
            src={photo.src} 
            alt={photo.title}
            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
          />
          
          <div className="absolute inset-0 flex items-center justify-center text-white/0 group-hover:text-white/100 font-serif text-2xl bg-black/0 group-hover:bg-black/40 transition-all duration-300 z-10">
            {photo.title}
          </div>
      </div>
    </motion.div>
  )
}
