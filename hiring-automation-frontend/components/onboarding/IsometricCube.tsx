'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const IsometricCube: React.FC = () => {
  return (
    <div className="relative w-32 h-32 mx-auto mb-6">
      <motion.div
        initial={{ rotateY: 0 }}
        animate={{ rotateY: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Front face */}
        <div className="absolute w-24 h-24 bg-success/20 border-2 border-success/40" 
          style={{ transform: 'translateZ(12px)' }} />
        {/* Top face */}
        <div className="absolute w-24 h-24 bg-success/30 border-2 border-success/50"
          style={{ transform: 'rotateX(90deg) translateZ(12px)' }} />
        {/* Right face */}
        <div className="absolute w-24 h-24 bg-success/40 border-2 border-success/60"
          style={{ transform: 'rotateY(90deg) translateZ(12px)' }} />
      </motion.div>
    </div>
  );
};

