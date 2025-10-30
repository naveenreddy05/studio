'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import { pricingPlans } from '@/lib/data';
import { Button } from '../ui/button';
import { Check, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Pricing() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  return (
    <section ref={ref} id="pricing" className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className={cn('text-center transition-all duration-1000', isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
            Choose Your Verification Level
          </h2>
        </div>
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {pricingPlans.map((plan, index) => (
            <div
              key={plan.title}
              className={cn(
                'fade-in-up flex flex-col rounded-xl border p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-2',
                plan.emphasized ? 'bg-secondary text-secondary-foreground border-primary shadow-2xl scale-105' : 'bg-background',
                isInView ? 'in-view' : ''
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="flex-grow">
                <h3 className={cn('text-lg font-semibold', plan.emphasized ? 'text-white' : 'text-primary')}>{plan.level}</h3>
                <p className={cn('text-sm font-semibold mt-1', plan.emphasized ? 'text-trust-level-2' : 'text-foreground')}>{plan.title}</p>
                <div className="mt-6">
                  <span className={cn('text-4xl font-bold', plan.emphasized ? 'text-white' : 'text-foreground')}>{plan.price}</span>
                  <span className={cn('text-sm font-medium', plan.emphasized ? 'text-white/70' : 'text-muted-foreground')}>{plan.period}</span>
                </div>
                <p className={cn('mt-2 text-sm', plan.emphasized ? 'text-white/70' : 'text-muted-foreground')}>{plan.description}</p>
                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className={cn('h-5 w-5 mt-0.5 flex-shrink-0', plan.emphasized ? 'text-trust-level-2' : 'text-primary')} />
                      <span className={cn(plan.emphasized ? 'text-white/90' : 'text-muted-foreground')}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                 <Button asChild className={cn('w-full', plan.emphasized ? 'bg-white text-primary hover:bg-white/90' : '')} variant={plan.buttonVariant}>
                   <Link href="#">{plan.buttonLabel}</Link>
                 </Button>
                {plan.note && (
                  <div className="mt-4 text-center text-sm flex items-center justify-center gap-2 animate-pulse">
                    <Clock className="h-4 w-4" />
                    <span>{plan.note}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-16 text-center text-sm text-muted-foreground">
          Level 3 and Level 4 launching in 2026-2027. Early members get priority access and preferential pricing.
        </p>
      </div>
    </section>
  );
}
