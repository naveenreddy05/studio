'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import { Building2, ShieldX, Handshake, Check } from 'lucide-react';
import AnimatedCounter from './animated-counter';

const stats = [
  {
    icon: Building2,
    value: 63,
    suffix: ' Million+',
    label: 'SMBs operate online without digital trust verification',
  },
  {
    icon: ShieldX,
    value: 0,
    label: 'No national registry to prove digital security standards',
    prefix: 'Zero ',
    suffix: ' Infrastructure'
  },
  {
    icon: Handshake,
    value: 100,
    suffix: '% Blind Trust',
    label: 'Every transaction requires complete trust assumption',
  },
];

const valueProps = [
  'National registry of verified businesses',
  'Standardized trust verification system',
  'Transparent security scoring (like credit scores)',
  'API-ready for ecosystem integration',
];

export default function TrustGap() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  return (
    <section ref={ref} id="challenge" className="py-20 sm:py-32 bg-muted">
      <div className="container mx-auto px-4">
        <div className={cn('text-center transition-all duration-1000', isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <p className="font-semibold text-primary">THE CHALLENGE</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            India's digital economy operates on blind trust
          </h2>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={cn('fade-in-up text-center p-6', isInView ? 'in-view' : '')}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="flex justify-center">
                <div className="p-4 bg-background rounded-full shadow-sm">
                  <stat.icon className="h-8 w-8 text-primary" />
                </div>
              </div>
              <p className="mt-4 text-4xl font-bold text-foreground">
                {stat.prefix}
                <AnimatedCounter target={stat.value} />
                {stat.suffix}
              </p>
              <p className="mt-2 text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
           <div className={cn('fade-in-up', isInView ? 'in-view' : '')} style={{transitionDelay: '600ms'}}>
              <h3 className="text-xl font-semibold text-foreground">
                FERMOR fills this gap with verification infrastructure
              </h3>
              <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4 max-w-4xl mx-auto">
                {valueProps.map((prop, i) => (
                  <div key={i} className="flex items-center gap-2 text-muted-foreground justify-center sm:justify-start">
                    <Check className="h-5 w-5 text-green-500" />
                    <span>{prop}</span>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
}
