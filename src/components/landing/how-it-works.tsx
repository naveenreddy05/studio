'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, Globe, ShieldCheck, Award } from 'lucide-react';
import Link from 'next/link';

const steps = [
  {
    icon: Globe,
    title: 'Submit Domain',
    description: [
      'Enter your business website domain',
      'Free, takes 30 seconds',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Automated Verification',
    description: [
      '30-point security scan',
      'SSL/TLS & email validation',
      'Security headers check'
    ],
  },
  {
    icon: Award,
    title: 'Receive Credentials',
    description: [
      'Official trust badge',
      'Digital certificate & registry listing',
      'Member ID assignment',
    ],
  },
];

export default function HowItWorks() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.2 });

  return (
    <section ref={ref} id="how-it-works" className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className={cn('text-center transition-all duration-1000', isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
            How FERMOR Verification Works
          </h2>
        </div>
        <div className="relative mt-16">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2 hidden md:block" />
          <div className="grid md:grid-cols-3 gap-12 relative">
            {steps.map((step, index) => (
              <div
                key={index}
                className={cn('fade-in-up text-center bg-background p-4', isInView ? 'in-view' : '')}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex justify-center items-center mb-4">
                  <div className="bg-primary/10 text-primary p-4 rounded-full">
                    <step.icon className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mt-6">
                  <span className="text-primary">Step {index + 1}:</span> {step.title}
                </h3>
                <ul className="mt-4 space-y-1 text-muted-foreground">
                  {step.description.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className={cn('mt-16 text-center transition-opacity duration-1000 delay-500', isInView ? 'opacity-100' : 'opacity-0')}>
          <Button size="lg" asChild>
            <Link href="#">
              Start Free Verification <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
