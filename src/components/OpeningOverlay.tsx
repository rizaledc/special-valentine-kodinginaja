"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';
import MusicPlayer from './MusicPlayer';

export default function OpeningOverlay() {
  const [hasStarted, setHasStarted] = useState(false);

  return (
    <>
      <MusicPlayer isPlaying={hasStarted} />
      <AnimatePresence>
        {!hasStarted && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 text-white"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-8 text-pink-500">
                For You
              </h1>
              <button
                onClick={() => setHasStarted(true)}
                className="group relative px-8 py-4 bg-pink-600 rounded-full text-xl font-semibold hover:bg-pink-700 transition-all flex items-center gap-2 mx-auto"
              >
                <span>Start Journey</span>
                <Heart className="w-6 h-6 animate-pulse group-hover:scale-110 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
