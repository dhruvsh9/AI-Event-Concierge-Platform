import { z } from "zod";

export const proposalInputSchema = z.object({
  description: z
    .string()
    .trim()
    .min(12, "Describe the event in at least 12 characters.")
    .max(1000, "Keep the event description under 1000 characters."),
});

export const aiProposalSchema = z.object({
  venueName: z.string().trim().min(1),
  location: z.string().trim().min(1),
  estimatedCost: z.string().trim().min(1),
  whyItFits: z.string().trim().min(1),
});

export type AiProposal = z.infer<typeof aiProposalSchema>;
