'use client';

import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/use-in-view';

type AnimatedCounterProps = {
  target: number;
  duration?: number;
  className?: string;
};

const AnimatedCounter = ({ target, duration = 2000, className }: AnimatedCounterProps) => {
  const [count, setCount] = useState(0);
  const [ref, isInView] = useInView({ once: true });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      let start = 0;
      const startTime = Date.now();

      const animateCount = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        const currentCount = Math.floor(progress * (target - start) + start);
        setCount(currentCount);

        if (progress < 1) {
          requestAnimationFrame(animateCount);
        } else {
          setCount(target);
        }
      };

      requestAnimationFrame(animateCount);
    }
  }, [isInView, target, duration, hasAnimated]);

  return (
    <span ref={ref} className={className}>
      {count.toLocaleString()}
    </span>
  );
};

export default AnimatedCounter;
