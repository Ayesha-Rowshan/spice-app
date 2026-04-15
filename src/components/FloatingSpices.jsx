import React from 'react';
import { motion } from 'framer-motion';

const FloatingSpices = () => {
  const spiceElements = [
    { color: '#8B0000', size: 12, top: '10%', left: '5%' },
    { color: '#F4C430', size: 8, top: '25%', left: '85%' },
    { color: '#FFC30B', size: 15, top: '60%', left: '15%' },
    { color: '#D4AF37', size: 10, top: '80%', left: '80%' },
    { color: '#654321', size: 20, top: '40%', left: '90%' },
    { color: '#8B0000', size: 6, top: '15%', left: '40%' },
    { color: '#FFC30B', size: 12, top: '75%', left: '50%' },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {spiceElements.map((spice, index) => (
        <motion.div
          key={index}
          className="absolute rounded-full opacity-20"
          style={{
            backgroundColor: spice.color,
            width: spice.size,
            height: spice.size,
            top: spice.top,
            left: spice.left,
            filter: 'blur(1px)',
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 20, 0],
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5 + index * 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {/* Powder Burst Effects */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-spice-red/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-spice-saffron/10 rounded-full blur-[150px] -z-10" />
    </div>
  );
};

export default FloatingSpices;
