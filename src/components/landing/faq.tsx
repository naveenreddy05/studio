'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useInView } from '@/hooks/use-in-view';
import { faqData } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function Faq() {
  const [ref, isInView] = useInView({ once: true, threshold: 0.1 });
  const half = Math.ceil(faqData.length / 2);
  const leftFaqs = faqData.slice(0, half);
  const rightFaqs = faqData.slice(half);

  return (
    <section ref={ref} id="faq" className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className={cn('text-center transition-all duration-1000', isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10')}>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-12">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-x-12 max-w-6xl mx-auto">
          <div className={cn('fade-in-up', isInView ? 'in-view' : '')}>
            <Accordion type="single" collapsible className="w-full">
              {leftFaqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className={cn('fade-in-up', isInView ? 'in-view' : '')} style={{transitionDelay: '200ms'}}>
            <Accordion type="single" collapsible className="w-full">
              {rightFaqs.map((faq, index) => (
                <AccordionItem value={`item-${index + half}`} key={index + half}>
                  <AccordionTrigger className="text-left text-base font-medium hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
