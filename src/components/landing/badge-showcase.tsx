'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';
import { Level1Badge, QrCodeIcon } from '@/components/landing/icons';
import React, { useRef, useState } from 'react';

const usagePoints = [
  'Website footer or header',
  'Email signatures',
  'LinkedIn company page',
  'Business proposals & invoices',
  'Google My Business profile',
  'Marketing materials',
];

export default function BadgeShowcase() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.2 });
  const badgeRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!badgeRef.current) return;
    const rect = badgeRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const { width, height } = rect;
    const rotateX = (y / height - 0.5) * -30; // Max rotation 15 degrees
    const rotateY = (x / width - 0.5) * 30; // Max rotation 15 degrees
    setRotate({ x: rotateX, y: rotateY });
  };

  const onMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className={cn('text-center transition-opacity duration-1000', isInView ? 'opacity-100' : 'opacity-0')}>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
            Your Official Verification Credentials
          </h2>
        </div>
        <div className="mt-16 grid md:grid-cols-2 gap-16 items-center">
          <div
            className={cn('fade-in-up', isInView ? 'in-view' : '')}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            style={{ perspective: '1000px' }}
          >
            <div
              ref={badgeRef}
              className="relative w-full max-w-sm mx-auto p-8 rounded-2xl bg-gray-50 border border-border shadow-2xl transition-transform duration-300 ease-out"
              style={{ transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)` }}
            >
              <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
              <div className="relative">
                <Level1Badge className="w-full h-auto" />
                <div className="mt-6 text-center">
                  <h3 className="font-semibold text-foreground">Member #FM-001847</h3>
                  <div className="flex justify-center mt-4">
                     <QrCodeIcon className="h-24 w-24" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">
                    Digitally Signed | Valid: Oct 28, 2025
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className={cn('fade-in-up', isInView ? 'in-view' : '')} style={{transitionDelay: '200ms'}}>
            <div>
              <h3 className="text-2xl font-semibold text-foreground">Display Everywhere</h3>
              <ul className="mt-4 space-y-3">
                {usagePoints.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span className="text-muted-foreground">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-12">
              <h3 className="text-2xl font-semibold text-foreground">Real-Time Verification</h3>
              <p className="mt-4 text-muted-foreground">
                Customers scan the QR code or click the badge to see your:
              </p>
              <ul className="mt-4 space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2"><span>•</span> Current verification status</li>
                <li className="flex items-center gap-2"><span>•</span> Trust score (Level 2+)</li>
                <li className="flex items-center gap-2"><span>•</span> Verification date &amp; validity</li>
                <li className="flex items-center gap-2"><span>•</span> Member ID confirmation</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const BgGrid = () => (
  <div
    className="absolute inset-0"
    style={{
      backgroundImage:
        'linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)',
      backgroundSize: '2rem 2rem',
    }}
  />
);
