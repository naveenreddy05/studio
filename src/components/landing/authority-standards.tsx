'use client';

import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import { CertInLogo, IsoLogo, McaLogo, NistLogo } from '@/components/landing/icons';

const standards = [
  { icon: IsoLogo, title: 'Compliant Methodology', standard: 'ISO 27001' },
  { icon: NistLogo, title: 'Framework Aligned', standard: 'NIST' },
  { icon: CertInLogo, title: 'Guidelines Following', standard: 'CERT-In' },
  { icon: McaLogo, title: 'Integrated Data Source', standard: 'MCA/ROC' },
];

export default function AuthorityStandards() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className={cn('transition-all duration-1000', isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <h2 className="text-3xl md:text-4xl font-semibold text-center text-foreground">
            Built on Industry Standards
          </h2>
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {standards.map((item, index) => (
              <div
                key={item.standard}
                className={cn(
                  "fade-in-up rounded-xl border border-border/50 bg-white/50 p-6 text-center shadow-lg backdrop-blur-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2",
                  isInView ? 'in-view' : ''
                )}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-center items-center h-16">
                  <item.icon className="h-12 w-auto" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{item.standard}</h3>
                <p className="text-sm text-muted-foreground">{item.title}</p>
              </div>
            ))}
          </div>
          <p className="mt-16 text-center text-xs text-muted-foreground max-w-3xl mx-auto">
            FERMOR Trust Authority operates verification services in accordance with cybersecurity best practices as defined by ISO 27001 standards, NIST Cybersecurity Framework, and CERT-In guidelines. All verifications are conducted using industry-standard methodologies.
          </p>
        </div>
      </div>
    </section>
  );
}
