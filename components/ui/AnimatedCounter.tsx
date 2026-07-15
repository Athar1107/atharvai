'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  end,
  suffix = '',
  duration = 2000,
  className = '',
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });
  const started = useRef(false);

  useEffect(() => {
    if (inView && !started.current) {
      started.current = true;
      // Calculate dynamic duration for small values to make counting rapid and snappy
      const finalDuration = duration === 2000 ? Math.min(800, 300 + end * 50) : duration;
      const startTime = performance.now();
      
      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / finalDuration, 1);
        // easeOutQuad is much better distributed for small stats (2, 5, 8)
        const eased = progress * (2 - progress);
        
        setCount(Math.floor(eased * end));
        
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setCount(end); // Ensure we end exactly on target
        }
      };
      
      requestAnimationFrame(step);
    }
  }, [inView, end, duration]);

  return (
    <span ref={ref} className={className}>
      {count}
      {suffix}
    </span>
  );
}
