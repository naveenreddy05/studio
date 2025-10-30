'use server';

/**
 * @fileOverview AI-driven security advisor flow for Level 2 members.
 *
 * - getSecurityAdvice - A function that provides security advice via WhatsApp.
 * - SecurityAdviceInput - The input type for the getSecurityAdvice function.
 * - SecurityAdviceOutput - The return type for the getSecurityAdvice function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SecurityAdviceInputSchema = z.object({
  businessDescription: z
    .string()
    .describe('Description of the Level 2 member business.'),
  trustScore: z.number().describe('The current FERMOR Trust Score of the business.'),
  recentVulnerabilities: z
    .string()
    .describe('List of recent vulnerabilities identified in the business security scans.'),
});
export type SecurityAdviceInput = z.infer<typeof SecurityAdviceInputSchema>;

const SecurityAdviceOutputSchema = z.object({
  advice: z.string().describe('AI-driven security advice for the Level 2 member.'),
});
export type SecurityAdviceOutput = z.infer<typeof SecurityAdviceOutputSchema>;

export async function getSecurityAdvice(input: SecurityAdviceInput): Promise<SecurityAdviceOutput> {
  return securityAdviceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'securityAdvicePrompt',
  input: {schema: SecurityAdviceInputSchema},
  output: {schema: SecurityAdviceOutputSchema},
  prompt: `You are an AI security advisor providing guidance to Level 2 members of FERMOR Trust Authority.
  Based on the business description, current trust score, and recent vulnerabilities, provide actionable advice that the member can implement to proactively address potential security weaknesses and improve their trust score.

  Business Description: {{{businessDescription}}}
  Current Trust Score: {{{trustScore}}}
  Recent Vulnerabilities: {{{recentVulnerabilities}}}

  Provide concise and practical advice that can be easily understood and implemented by the member.
  Focus on immediate steps they can take to enhance their security posture.
  Advise them to consult with human experts for complex issues.
  Structure the advice in a way that is suitable for sending as a WhatsApp message.
  Keep the message short and to the point.
  Format the advice as markdown.
  `,
});

const securityAdviceFlow = ai.defineFlow(
  {
    name: 'securityAdviceFlow',
    inputSchema: SecurityAdviceInputSchema,
    outputSchema: SecurityAdviceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
