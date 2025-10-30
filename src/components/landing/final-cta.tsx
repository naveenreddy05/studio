'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, ShieldCheck } from 'lucide-react';
import AnimatedCounter from './animated-counter';
import { CertInLogo, IsoLogo, McaLogo, NistLogo } from '@/components/landing/icons';

export default function FinalCta() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-muted">
      <div className="container mx-auto px-4">
        <div className={cn('max-w-3xl mx-auto text-center transition-all duration-1000', isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <p className="font-semibold text-primary">Ready to build trust?</p>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            Become a Founding Member Today
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            Join the first 1,000 businesses building India's digital trust infrastructure.
          </p>

          <div className="my-10 flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-8 bg-background/50 p-4 rounded-lg border">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">
                <AnimatedCounter target={847} />
              </div>
              <p className="text-sm text-muted-foreground">Spots Remaining</p>
            </div>
            <div className="h-8 w-px bg-border hidden sm:block"></div>
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">
                <AnimatedCounter target={153} />
              </div>
              <p className="text-sm text-muted-foreground">Already Verified</p>
            </div>
            <div className="h-8 w-px bg-border hidden sm:block"></div>
            <div className="text-center">
              <p className="text-3xl font-bold text-foreground">
                ₹749/mo
              </p>
              <p className="text-sm text-muted-foreground">Locked Forever</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base">
              Get Level 1 Verified — Free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="text-base">
              Secure Founding Membership <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="mt-12 flex justify-center items-center gap-6">
            <IsoLogo className="h-6 text-muted-foreground" />
            <NistLogo className="h-6 text-muted-foreground" />
            <CertInLogo className="h-6 text-muted-foreground" />
            <McaLogo className="h-6 text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  );
}
