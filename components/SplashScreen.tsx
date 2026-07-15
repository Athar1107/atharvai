'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { FilmGrain } from './ui/FilmGrain';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  type: 'shard' | 'ring' | 'glow' | 'dust';
  opacity: number;
  rotation: number;
  vr: number; // Rotational velocity
  color: string;
  angle: number; // Specific orbit angle
  radius: number; // Target radius
  locked: boolean;
}

interface SplashScreenProps {
  onComplete?: () => void;
  onZoomStart?: () => void;
}

export default function SplashScreen({ onComplete, onZoomStart }: SplashScreenProps) {
  const [mounted, setMounted] = useState(false);
  const [showSplash, setShowSplash] = useState(false);
  const [scene, setScene] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Ref to track scene to avoid stale closure in RAF loop
  const sceneRef = useRef(1);
  useEffect(() => {
    sceneRef.current = scene;
  }, [scene]);

  // Always play splash screen on load
  useEffect(() => {
    setMounted(true);
    setShowSplash(true);
  }, []);

  // Time scheduler for the scenes
  useEffect(() => {
    if (!showSplash) return;

    const t1 = setTimeout(() => setScene(2), 2000);  // Scene 2: Shards/particles appear
    const t2 = setTimeout(() => setScene(3), 5000);  // Scene 3: Attraction starts
    const t3 = setTimeout(() => setScene(4), 7000);  // Scene 4: Docking / rings lock
    const t4 = setTimeout(() => setScene(5), 8500);  // Scene 5: SVG Drawing begins
    const t5 = setTimeout(() => setScene(6), 10000); // Scene 6: Staggered Name reveal
    const t6 = setTimeout(() => {
      if (onComplete) onComplete();
    }, 12000); // Scene 7: Trigger unmount (exit transition starts)

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
    };
  }, [showSplash, onComplete]);

  // Canvas zero-gravity physics loop
  useEffect(() => {
    if (!showSplash) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const colors = {
      accent: 'rgba(233, 93, 44, ', // #E95D2C
      secondary: 'rgba(176, 206, 226, ', // #B0CEE2
    };

    // Initialize particles
    // 1. Volumetric dust (always present, drifts slowly)
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        size: Math.random() * 2 + 1,
        type: 'dust',
        opacity: Math.random() * 0.4 + 0.1,
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.005,
        color: Math.random() > 0.3 ? colors.secondary : colors.accent,
        angle: 0,
        radius: 0,
        locked: false,
      });
    }

    // 2. Geometric fragments/glass shards/glow points (appear in Scene 2)
    const initFragments = () => {
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      for (let i = 0; i < 24; i++) {
        const angle = (i / 24) * Math.PI * 2;
        // Spawning far away or hidden
        const dist = Math.random() * 100 + 200;
        const x = centerX + Math.cos(angle) * dist + (Math.random() - 0.5) * 50;
        const y = centerY + Math.sin(angle) * dist + (Math.random() - 0.5) * 50;

        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 8 + 4,
          type: i % 3 === 0 ? 'shard' : i % 3 === 1 ? 'ring' : 'glow',
          opacity: 0, // Fade in during Scene 2
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.02,
          color: i % 2 === 0 ? colors.secondary : colors.accent,
          angle,
          radius: 54, // Assemble circle size matching our SVG r=44 center
          locked: false,
        });
      }
    };

    initFragments();

    const drawShard = (c: CanvasRenderingContext2D, p: Particle) => {
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.rotation);
      c.beginPath();
      c.moveTo(-p.size, -p.size / 2);
      c.lineTo(p.size, -p.size);
      c.lineTo(p.size / 2, p.size);
      c.closePath();
      c.fillStyle = p.color + '0.08)'; // luxury glass transparent fill
      c.fill();
      c.strokeStyle = p.color + (p.opacity * 0.35).toString() + ')';
      c.lineWidth = 1;
      c.stroke();
      c.restore();
    };

    const drawRing = (c: CanvasRenderingContext2D, p: Particle) => {
      c.save();
      c.beginPath();
      c.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      c.strokeStyle = p.color + (p.opacity * 0.25).toString() + ')';
      c.lineWidth = 0.5;
      c.stroke();
      c.restore();
    };

    const drawGlow = (c: CanvasRenderingContext2D, p: Particle) => {
      c.save();
      const grad = c.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
      grad.addColorStop(0, p.color + (p.opacity * 0.6).toString() + ')');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = grad;
      c.beginPath();
      c.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
      c.fill();
      c.restore();
    };

    // Animation physics calculations
    const updateAndRender = () => {
      const curScene = sceneRef.current;
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        // Skip updating if it is locked in scene 5+
        if (p.locked && curScene >= 5) {
          // Fade out canvas particles to let the SVG render cleanly
          p.opacity = Math.max(0, p.opacity - 0.05);
        }

        // Dust particle base drift
        if (p.type === 'dust') {
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.vr;

          // Wrap boundaries
          if (p.x < 0) p.x = canvas.width;
          if (p.x > canvas.width) p.x = 0;
          if (p.y < 0) p.y = canvas.height;
          if (p.y > canvas.height) p.y = 0;

          // Render
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color + p.opacity.toString() + ')';
          ctx.fill();
          return;
        }

        // --- Geometric shards/fragments logic ---
        
        // Scene 2: Fade in fragments
        if (curScene === 2 && p.opacity < 1) {
          p.opacity = Math.min(1, p.opacity + 0.02);
        }

        // Scene 3 & 4: Gravitational pull & Orbit
        if (curScene === 3 || curScene === 4) {
          const targetX = centerX + Math.cos(p.angle) * p.radius;
          const targetY = centerY + Math.sin(p.angle) * p.radius;

          const dx = targetX - p.x;
          const dy = targetY - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 2 && curScene === 4) {
            p.x = targetX;
            p.y = targetY;
            p.vx = 0;
            p.vy = 0;
            p.locked = true;
            p.opacity = Math.min(1, p.opacity + 0.05);
          } else {
            // Gravitational pull force
            const force = curScene === 3 ? 0.015 : 0.04;
            p.vx += dx * force - p.vx * 0.05;
            p.vy += dy * force - p.vy * 0.05;

            // Spiral/orbit tangential force
            if (curScene === 3) {
              const tx = -(centerY - p.y) * 0.008;
              const ty = (centerX - p.x) * 0.008;
              p.vx += tx;
              p.vy += ty;
            }
          }
        }

        // Scene 2-3: Collision detection (bubble bouncing)
        if (curScene === 2 || (curScene === 3 && !p.locked)) {
          particles.forEach((other) => {
            if (other === p || other.type === 'dust' || other.locked) return;
            const odx = other.x - p.x;
            const ody = other.y - p.y;
            const odist = Math.sqrt(odx * odx + ody * ody);
            const minDist = p.size + other.size + 15;

            if (odist < minDist && odist > 0) {
              // Gentle push away
              const force = (minDist - odist) * 0.0003;
              p.vx -= odx * force;
              p.vy -= ody * force;
            }
          });
        }

        // Apply velocities
        if (!p.locked) {
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.vr;
        }

        // Render fragments
        if (p.opacity > 0) {
          if (p.type === 'shard') drawShard(ctx, p);
          else if (p.type === 'ring') drawRing(ctx, p);
          else if (p.type === 'glow') drawGlow(ctx, p);
        }
      });

      animId = requestAnimationFrame(updateAndRender);
    };

    updateAndRender();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [showSplash]);

  if (!mounted || !showSplash) return null;

  const name1 = 'ATHARV'.split('');
  const name2 = 'AMBEKAR'.split('');

  // Scene 7 Zoom Animations
  const zoomTransition = {
    duration: 1.4,
    ease: [0.22, 1, 0.36, 1] as const,
  };

  return (
    <motion.div
      key="splash-viewport"
      initial={{ opacity: 1, scale: 1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ 
        scale: 20, 
        opacity: 0,
        transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1] } 
      }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#1A2730]"
    >
          {/* Subtle Volumetric Light Background */}
          <div className="absolute inset-0 bg-volumetric pointer-events-none" />

          {/* Film Grain Texture */}
          <FilmGrain />

          {/* Canvas for drifting/orbiting fragments */}
          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

          {/* Central Logo Container (Draws itself in Scene 5) - Centered absolutely to align with canvas physics center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-36 h-36">
            {/* Soft Warm Backglow underneath logo (Scene 5+) */}
            <AnimatePresence>
              {scene >= 5 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                  className="absolute w-44 h-44 rounded-full bg-[#E95D2C]/6 blur-[40px] pointer-events-none"
                  style={{ mixBlendMode: 'screen' }}
                />
              )}
            </AnimatePresence>

            {/* SVG Outer Rings (Scene 4+) */}
            <AnimatePresence>
              {scene >= 4 && (
                <motion.svg
                  viewBox="0 0 100 100"
                  className="absolute w-28 h-28 text-white z-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ 
                    scale: 3.5, 
                    opacity: 0, 
                    transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] } 
                  }}
                  transition={{ duration: 0.8 }}
                >
                  {/* Outer thin ring */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="44"
                    fill="none"
                    stroke="#B0CEE2"
                    strokeWidth="1.2"
                    initial={{ pathLength: 0 }}
                    animate={scene >= 5 ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{ duration: 1.4, ease: 'easeInOut' }}
                  />
                  {/* Faint inner layout guides to guide fragments */}
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="36"
                    fill="none"
                    stroke="#E95D2C"
                    strokeWidth="0.8"
                    strokeDasharray="4, 4"
                    initial={{ opacity: 0 }}
                    animate={scene >= 4 ? { opacity: 0.35 } : {}}
                    transition={{ duration: 1.0 }}
                  />
                </motion.svg>
              )}
            </AnimatePresence>

            {/* Actual Logo Image: Vector 19.png with clipPath wipe & scale reveal (Scene 5+) */}
            <AnimatePresence>
              {scene >= 5 && (
                <motion.div
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)', opacity: 0, scale: 0.82 }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }}
                  exit={{ 
                    scale: 3.5, 
                    opacity: 0, 
                    transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] } 
                  }}
                  transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex justify-center items-center w-20 h-20"
                >
                  <Image
                    src="/Vector 19.png"
                    alt="Logo"
                    width={80}
                    height={80}
                    className="object-contain drop-shadow-[0_0_20px_rgba(233,93,44,0.45)]"
                    priority
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Faint luxury highlight rings in Scene 4+ */}
            {scene >= 4 && (
              <>
                <div className="absolute w-28 h-28 rounded-full border border-[#B0CEE2]/15 animate-ping duration-1000 opacity-20 pointer-events-none" />
                <div className="absolute w-32 h-32 rounded-full border border-[#E95D2C]/10 opacity-30 pointer-events-none" />
              </>
            )}
          </div>

          {/* Typography - Letters assemble dynamically in Scene 6 - Positioned absolutely below the center logo */}
          <motion.div
            exit={{ 
              y: 40, 
              opacity: 0, 
              transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } 
            }}
            className="absolute top-[calc(50%+100px)] left-1/2 -translate-x-1/2 flex flex-col items-center select-none z-20"
          >
            {/* First Name */}
            <div className="flex gap-2.5 overflow-hidden h-12 mb-1.5">
              {name1.map((letter, i) => (
                <motion.span
                  key={`name1-${i}`}
                  initial={{ 
                    opacity: 0, 
                    y: Math.random() > 0.5 ? -180 : 180, 
                    x: (Math.random() - 0.5) * 160 
                  }}
                  animate={scene >= 6 ? { opacity: 1, y: 0, x: 0 } : {}}
                  transition={{
                    type: 'spring',
                    stiffness: 60,
                    damping: 14,
                    mass: 1.1,
                    delay: i * 0.06 + 0.1,
                  }}
                  className="font-heading font-extrabold text-3xl sm:text-4xl text-white tracking-wider"
                  style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Last Name */}
            <div className="flex gap-2.5 overflow-hidden h-12 mb-8">
              {name2.map((letter, i) => (
                <motion.span
                  key={`name2-${i}`}
                  initial={{ 
                    opacity: 0, 
                    y: Math.random() > 0.5 ? -180 : 180, 
                    x: (Math.random() - 0.5) * 160 
                  }}
                  animate={scene >= 6 ? { opacity: 1, y: 0, x: 0 } : {}}
                  transition={{
                    type: 'spring',
                    stiffness: 60,
                    damping: 14,
                    mass: 1.1,
                    delay: (i + 6) * 0.06 + 0.1,
                  }}
                  className="font-heading font-extrabold text-3xl sm:text-4xl text-[#B0CEE2] tracking-wider"
                  style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Subtitles Fading in Underneath */}
            <div className="h-6 overflow-hidden flex flex-wrap justify-center items-center gap-2 sm:gap-3">
              {[
                'AI Engineer',
                '•',
                'Machine Learning',
                '•',
                'Full Stack Developer',
              ].map((text, i) => (
                <motion.span
                  key={`sub-${i}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={scene >= 6 ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1.0, delay: 1.4 + i * 0.15, ease: 'easeOut' }}
                  className={`text-slate-400 font-mono text-[9px] sm:text-[11px] tracking-widest uppercase ${
                    text === '•' ? 'text-[#E95D2C]' : ''
                  }`}
                >
                  {text}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </motion.div>
  );
}
