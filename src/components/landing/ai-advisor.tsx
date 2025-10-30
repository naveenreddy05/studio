'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  getSecurityAdvice,
  SecurityAdviceInput,
} from '@/ai/flows/ai-security-advisor';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Zap } from 'lucide-react';
import { useInView } from '@/hooks/use-in-view';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  businessDescription: z
    .string()
    .min(20, 'Please provide a more detailed description (at least 20 characters).'),
  trustScore: z.coerce.number().min(0).max(800),
  recentVulnerabilities: z
    .string()
    .min(10, 'Please describe recent issues (at least 10 characters).'),
});

export default function AiAdvisor() {
  const [advice, setAdvice] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const [ref, isInView] = useInView({ once: true, threshold: 0.2 });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      businessDescription: '',
      trustScore: 550,
      recentVulnerabilities: 'None detected in our last scan.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAdvice('');
    try {
      const input: SecurityAdviceInput = {
        ...values,
      };
      const result = await getSecurityAdvice(input);
      setAdvice(result.advice);
    } catch (error) {
      console.error('Error getting security advice:', error);
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: 'Could not fetch AI security advice. Please try again.',
      });
    }
    setIsLoading(false);
  }

  return (
    <section ref={ref} className="py-20 sm:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div
          className={cn(
            'text-center transition-all duration-1000',
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          )}
        >
          <p className="font-semibold text-primary flex items-center justify-center gap-2">
            <Zap className="h-5 w-5" />
            AI-Powered Guidance
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Get Instant Security Advice
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Use our AI advisor to get personalized recommendations based on your
            business profile and trust score.
          </p>
        </div>

        <div className="mt-16 max-w-4xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12">
          <div
            className={cn('fade-in-up', isInView ? 'in-view' : '')}
            style={{ transitionDelay: '200ms' }}
          >
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <FormField
                  control={form.control}
                  name="businessDescription"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Business Description</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'An e-commerce store selling handmade leather goods across India.'"
                          {...field}
                          rows={4}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="recentVulnerabilities"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Recent Issues or Concerns</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., 'We had a brief outage last month, and a customer reported a suspicious email.'"
                          {...field}
                          rows={3}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? 'Generating Advice...' : 'Get AI Advice'}
                </Button>
              </form>
            </Form>
          </div>
          <div
            className={cn('fade-in-up', isInView ? 'in-view' : '')}
            style={{ transitionDelay: '400ms' }}
          >
            <Card
              className={`min-h-[280px] transition-all ${
                advice || isLoading ? 'border-primary/50' : ''
              }`}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Bot />
                  AI Security Advisor Says:
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isLoading && (
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                    <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                    <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                  </div>
                )}
                {advice && (
                  <div
                    className="prose prose-sm max-w-none text-foreground"
                    dangerouslySetInnerHTML={{
                      __html: advice.replace(/\n/g, '<br />'),
                    }}
                  />
                )}
                {!advice && !isLoading && (
                  <p className="text-muted-foreground">
                    Your personalized security advice will appear here.
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
