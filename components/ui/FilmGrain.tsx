'use client';

import { useEffect, useRef } from 'react';

interface FilmGrainProps {
  paused?: boolean;
}

export function FilmGrain({ paused = false }: FilmGrainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (paused) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    // Create 5 small offscreen canvases for cached noise patterns
    const patternSize = 256;
    const cacheCount = 5;
    const cacheCanvases: HTMLCanvasElement[] = [];

    for (let c = 0; c < cacheCount; c++) {
      const offscreen = document.createElement('canvas');
      offscreen.width = patternSize;
      offscreen.height = patternSize;
      const oCtx = offscreen.getContext('2d');
      if (oCtx) {
        const imgData = oCtx.createImageData(patternSize, patternSize);
        const data = imgData.data;

        for (let i = 0; i < data.length; i += 4) {
          // Subtle film noise distribution
          if (Math.random() > 0.05) continue;

          const val = Math.random() * 15; // Faint grayscale variation
          data[i] = val;     // R
          data[i + 1] = val; // G
          data[i + 2] = val; // B
          data[i + 3] = Math.random() * 20; // Subtle alpha overlay (max 20)
        }
        oCtx.putImageData(imgData, 0, 0);
        cacheCanvases.push(offscreen);
      }
    }

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize, { passive: true });
    resize();

    let frameCount = 0;
    let lastDraw = 0;
    const frameInterval = 83; // ~12fps keeps film grain cinematic without taxing the GPU

    const render = (now: number) => {
      if (now - lastDraw >= frameInterval) {
        lastDraw = now;
        const width = canvas.width;
        const height = canvas.height;

        ctx.clearRect(0, 0, width, height);

        const patternCanvas = cacheCanvases[frameCount % cacheCanvases.length];
        if (patternCanvas) {
          const pattern = ctx.createPattern(patternCanvas, 'repeat');
          if (pattern) {
            ctx.save();
            ctx.fillStyle = pattern;

            const offsetX = Math.floor(Math.random() * patternSize);
            const offsetY = Math.floor(Math.random() * patternSize);
            ctx.translate(offsetX, offsetY);

            ctx.fillRect(-offsetX, -offsetY, width + offsetX, height + offsetY);
            ctx.restore();
          }
        }

        frameCount++;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
    />
  );
}
