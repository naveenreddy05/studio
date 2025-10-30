'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import { trustLevels } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import Link from 'next/link';

export default function TrustLevels() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  return (
    <section ref={ref} id="levels" className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className={cn('text-center transition-all duration-1000', isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <p className="font-semibold text-primary">VERIFICATION LEVELS</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Your Path to Digital Trust
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {trustLevels.map((level, index) => (
            <div
              key={level.name}
              className={cn(
                'fade-in-up flex flex-col rounded-xl border p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2',
                `border-${level.colorName}`,
                index === 1 && 'lg:scale-105 bg-muted',
                isInView ? 'in-view' : ''
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex-grow">
                <h3 className="text-sm font-bold uppercase" style={{ color: level.color }}>
                  LEVEL {level.level}
                </h3>
                <p className="text-xl font-semibold text-foreground mt-1">{level.name}</p>
                <div className="my-6 flex justify-center items-center h-24">
                  <level.badge className="w-24 h-24" />
                </div>
                <p className="font-semibold text-foreground">{level.tagline}</p>
                <div className="mt-6 text-sm text-muted-foreground">
                  <p className="font-semibold text-foreground/80">{level.includes.title}</p>
                  <ul className="mt-2 space-y-2">
                    {level.includes.items.map((item, i) => (
                      <li key={i} className="flex gap-2">
                        <Check className="h-4 w-4 mt-0.5 flex-shrink-0 text-green-500" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 text-sm">
                  <p><strong className="text-foreground/80">{level.access.title}:</strong> {level.access.value}</p>
                  <p><strong className="text-foreground/80">{level.time.title}:</strong> {level.time.value}</p>
                </div>
              </div>
              <div className="mt-8">
                <Button asChild className="w-full" variant={level.buttonVariant}>
                  <Link href="#">{level.buttonLabel}</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
