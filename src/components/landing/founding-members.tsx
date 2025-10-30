'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Award } from 'lucide-react';
import { foundingMembers } from '@/lib/data';

export default function FoundingMembers() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.2 });

  const members = [...foundingMembers, ...foundingMembers];

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-muted overflow-hidden">
      <div className="container mx-auto px-4">
        <div className={cn('text-center transition-all duration-1000', isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <p className="font-semibold text-primary">FOUNDING MEMBERS</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            India's First 1,000 Verified Businesses
          </h2>
        </div>
      </div>
      <div
        className={cn('mt-16 group flex gap-8 animate-marquee-horizontal hover:[animation-play-state:paused] items-stretch', isInView ? 'opacity-100' : 'opacity-0')}
      >
        {members.map((member, index) => (
          <div key={index} className="flex-shrink-0 w-80 bg-background p-6 rounded-xl border shadow-sm">
            <div className="flex items-center gap-3">
              <Award className="h-6 w-6 text-trust-level-3" />
              <h3 className="font-semibold text-foreground truncate">{member.name}</h3>
            </div>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>Level 2 Monitored | Score: {member.score}/100</p>
              <p>{member.location} · {member.industry}</p>
              <p>Member #{member.memberId}</p>
            </div>
            <Button variant="link" asChild className="mt-4 px-0">
              <Link href="#">View Badge <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
        ))}
      </div>
      <div className="container mx-auto px-4 mt-16 text-center">
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Only the first 1,000 businesses receive Founding Member status with lifetime pricing protection at ₹749/month.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">Secure Your Founding Membership <ArrowRight className="ml-2 h-4 w-4" /></Button>
          <Button size="lg" variant="link">View Full Registry <ArrowRight className="ml-2 h-4 w-4" /></Button>
        </div>
      </div>
    </section>
  );
}
