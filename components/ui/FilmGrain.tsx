'use client';

import { useEffect, useRef } from 'react';

export function FilmGrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    // Generate random noise patterns to simulate film grain
    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      
      // Clear previous frames
      ctx.clearRect(0, 0, width, height);

      // Create a pattern of random noise
      const imgData = ctx.createImageData(width, height);
      const data = imgData.data;

      // We only want a very subtle noise, so we write to alpha or grayscale randomly
      for (let i = 0; i < data.length; i += 4) {
        // Only modify a subset of pixels to keep it light
        if (Math.random() > 0.05) continue;

        const val = Math.random() * 15; // Subtle variation (0-15 grayscale)
        
        data[i] = val;     // R
        data[i + 1] = val; // G
        data[i + 2] = val; // B
        data[i + 3] = Math.random() * 20; // Alpha (very faint, max 20 out of 255)
      }

      ctx.putImageData(imgData, 0, 0);
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[9999] opacity-35"
      style={{ mixBlendMode: 'overlay' }}
    />
  );
}
