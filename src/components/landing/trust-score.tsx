'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import AnimatedCounter from './animated-counter';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const scoreCategories = [
  { name: 'Core Security', points: 180, max: 200, color: 'bg-green-500' },
  { name: 'Email Auth', points: 195, max: 200, color: 'bg-blue-500' },
  { name: 'Headers', points: 142, max: 150, color: 'bg-yellow-500' },
  { name: 'Vulnerabilities', points: 135, max: 150, color: 'bg-purple-500' },
  { name: 'Dark Web', points: 100, max: 100, color: 'bg-red-500' },
];

const AnimatedProgress = ({ value, className }: { value: number; className?: string }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => setProgress(value), 500);
        return () => clearTimeout(timer);
    }, [value]);

    return <Progress value={progress} className={cn("h-2", className)} />;
};

export default function TrustScore() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.3 });
  const totalScore = 652;
  const maxScore = 800;

  return (
    <section ref={ref} id="trust-score" className="py-20 sm:py-32 bg-muted">
      <div className="container mx-auto px-4">
        <div className={cn('text-center transition-all duration-1000', isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
            The FERMOR Trust Score™
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            An 800-point system measuring digital security maturity.
          </p>
        </div>

        <div className={cn('mt-16 grid lg:grid-cols-3 gap-8 items-center', isInView ? 'opacity-100' : 'opacity-0')}>
          <div className={cn('fade-in-up lg:col-span-1 p-8 bg-background rounded-2xl shadow-xl border', isInView ? 'in-view' : '')}>
            <p className="text-sm font-semibold text-muted-foreground">FERMOR Trust Score</p>
            <div className="my-4 text-7xl font-bold text-foreground flex items-baseline justify-center">
              <AnimatedCounter target={totalScore} />
              <span className="text-3xl text-muted-foreground">/ {maxScore}</span>
            </div>
            {isInView && <AnimatedProgress value={(totalScore / maxScore) * 100} />}
            <p className="mt-4 text-center text-green-600 font-semibold">Level 2 Active | Good Security</p>
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-3 gap-6">
            {scoreCategories.map((category, index) => (
              <div
                key={category.name}
                className={cn('fade-in-up p-4 bg-background rounded-lg border shadow-sm', isInView ? 'in-view' : '')}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <p className="text-sm font-semibold text-foreground">{category.name}</p>
                <p className="text-xl font-bold text-primary my-1">
                  <AnimatedCounter target={category.points} />
                  <span className="text-sm font-medium text-muted-foreground"> / {category.max} pts</span>
                </p>
                {isInView && <AnimatedProgress value={(category.points / category.max) * 100} className={category.color} />}
              </div>
            ))}
            <div
                className={cn('fade-in-up col-span-2 md:col-span-3 flex items-center justify-center p-4 bg-background rounded-lg border shadow-sm', isInView ? 'in-view' : '')}
                style={{ transitionDelay: `700ms` }}
              >
                 <p className="text-sm text-center text-muted-foreground"> Full methodology published in documentation.</p>
             </div>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className={cn('fade-in-up', isInView ? 'in-view' : '')} style={{transitionDelay: '800ms'}}>
                <h3 className="text-xl font-semibold text-foreground">Why 800 Points?</h3>
                <p className="mt-2 text-muted-foreground">Inspired by credit scoring (300-850 range), our 800-point 
system provides granular visibility into digital security maturity. 
Small improvements are measurable and meaningful.</p>
            </div>
            <div className={cn('fade-in-up', isInView ? 'in-view' : '')} style={{transitionDelay: '900ms'}}>
                <h3 className="text-xl font-semibold text-foreground">Transparent Methodology</h3>
                <p className="mt-2 text-muted-foreground">Every checkpoint is documented. Scoring is consistent and 
objective. Based on ISO 27001, NIST Framework, and CERT-In 
guidelines.</p>
            </div>
        </div>

        <div className={cn('mt-12 text-center transition-opacity duration-1000 delay-[1s]', isInView ? 'opacity-100' : 'opacity-0')}>
          <Button asChild variant="link" size="lg">
            <Link href="#">View Scoring Methodology <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
