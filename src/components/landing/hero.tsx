'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const TrustBar = () => (
  <div className="w-full border-t border-white/10 bg-black/20 backdrop-blur-sm">
    <div className="container mx-auto px-4 py-3">
      <div className="flex flex-col sm:flex-row justify-center items-center gap-x-6 gap-y-2 text-sm text-slate-300 text-center">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span>Trusted by <strong>1,000+</strong> businesses</span>
        </div>
        <div className="hidden sm:block w-px h-4 bg-white/20"></div>
        <div className="flex items-center gap-2">
          <CheckCircle className="h-4 w-4 text-emerald-400" />
          <span>Built on ISO 27001 &amp; NIST Standards</span>
        </div>
      </div>
    </div>
  </div>
);

const AnimatedBackground = () => (
  <div className="absolute inset-0 -z-10 overflow-hidden bg-[#0A2540]">
    <div className="absolute inset-0 bg-gradient-mesh opacity-30 animate-gradient"></div>
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,115,230,0.2),transparent_40%)]"></div>
  </div>
);


export default function Hero() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });

  return (
    <section className="relative text-white overflow-hidden">
      <AnimatedBackground />
      <div ref={ref} className="container mx-auto px-4 pt-32 pb-20 sm:pt-40 sm:pb-28 text-center">
        <div 
          className={cn(
            'transition-all ease-out duration-1000', 
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          )}
        >
          <div className="max-w-4xl mx-auto">
            <p className="font-semibold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              India's First Digital Trust Layer
            </p>
            <h1 className="mt-4 text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tighter leading-tight">
              Building the{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 gradient-text">
                verification layer
              </span>
              <br/>for India's digital economy
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-base sm:text-lg text-slate-300/90 leading-relaxed">
              Just as Aadhaar became India's identity layer and UPI became the payments layer, FERMOR is becoming the trust layer—infrastructure that proves businesses are secure, verified, and trustworthy.
            </p>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="font-semibold bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg transition-transform duration-200 hover:scale-105">
              <Link href="#">
                Get Level 1 Verified — Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-semibold bg-transparent text-white border-white/50 hover:bg-white hover:text-primary transition-colors duration-200">
              <Link href="#">
                View Founding Members
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <div className={cn('transition-opacity duration-1000 delay-500', isInView ? 'opacity-100' : 'opacity-0')}>
        <TrustBar />
      </div>
    </section>
  );
}
