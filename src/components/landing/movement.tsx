'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import AnimatedCounter from './animated-counter';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const stats = [
  { value: 1000, label: 'Founding Members', suffix: '+' },
  { value: 30, label: 'Verification System', suffix: '-Point' },
  { value: 0, label: 'Level 1 Cost', prefix: '₹' },
];

export default function Movement() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.3 });

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4">
        <div className={cn('max-w-3xl mx-auto text-center transition-all duration-1000', isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            "Don't just exist online. <br />Be trusted online."
          </h2>
          <div className="mt-8 space-y-6 text-lg text-secondary-foreground/80">
            <p className={cn('fade-in-up', isInView ? 'in-view' : '')} style={{ transitionDelay: '200ms' }}>
              In 2025, India crossed 1 billion internet users. But we still transact on blind trust.
            </p>
            <p className={cn('fade-in-up', isInView ? 'in-view' : '')} style={{ transitionDelay: '400ms' }}>
              FERMOR is building India's Digital Trust Layer—the verification infrastructure that proves businesses are secure, verified, and worthy of trust.
            </p>
            <p className={cn('fade-in-up font-semibold', isInView ? 'in-view' : '')} style={{ transitionDelay: '600ms' }}>
              One verified business at a time. One trust transaction at a time.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={cn('fade-in-up text-center', isInView ? 'in-view' : '')}
                style={{ transitionDelay: `${800 + index * 100}ms` }}
              >
                <p className="text-5xl font-bold text-white">
                  {stat.prefix}
                  <AnimatedCounter target={stat.value} />
                  {stat.suffix}
                </p>
                <p className="mt-2 text-secondary-foreground/60">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className={cn('mt-16 transition-opacity duration-1000', isInView ? 'opacity-100' : 'opacity-0')} style={{ transitionDelay: '1200ms' }}>
            <Button size="lg" variant="outline" className="bg-white text-primary hover:bg-white/90 hover:text-primary text-base font-semibold" asChild>
              <Link href="#">
                Join the Movement <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
