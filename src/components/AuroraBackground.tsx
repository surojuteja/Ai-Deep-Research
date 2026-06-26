'use client';

import React, { useEffect, useState } from 'react';

export default function AuroraBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-[#020205]">
      {/* Aurora Ambient Gradients */}
      <div 
        className="absolute inset-0 opacity-40 mix-blend-screen pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 20% 30%, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(236, 72, 153, 0.1) 0%, transparent 40%),
            radial-gradient(circle at 40% 80%, rgba(16, 185, 129, 0.08) 0%, transparent 45%),
            radial-gradient(circle at 70% 70%, rgba(59, 130, 246, 0.12) 0%, transparent 50%)
          `
        }}
      />

      {/* Floating Blurred Blobs */}
      <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full bg-indigo-500/10 blur-[80px] animate-float-slow pointer-events-none" />
      <div className="absolute bottom-[15%] right-[15%] w-[450px] h-[450px] rounded-full bg-pink-500/8 blur-[100px] animate-float-medium pointer-events-none" />
      <div className="absolute top-[50%] left-[60%] w-[250px] h-[250px] rounded-full bg-emerald-500/5 blur-[70px] animate-float-slow pointer-events-none" />

      {/* Interactive Mouse Glow */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full bg-indigo-600/8 blur-[120px] pointer-events-none transition-transform duration-300 ease-out -translate-x-1/2 -translate-y-1/2"
        style={{
          left: mousePos.x,
          top: mousePos.y,
        }}
      />

      {/* Grid Pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
    </div>
  );
}
