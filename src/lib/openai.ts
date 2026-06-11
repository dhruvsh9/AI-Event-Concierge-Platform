import OpenAI from "openai";
import { aiProposalSchema, type AiProposal } from "@/lib/schemas";

function getOpenAIClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY environment variable.");
  }

  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function generateVenueProposal(
  description: string,
): Promise<AiProposal> {
  const openai = getOpenAIClient();

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          'You are an AI event concierge for corporate offsites. Given a user event description, recommend one realistic venue proposal. Return only valid JSON with this exact shape: {"venueName":"string","location":"string","estimatedCost":"string","whyItFits":"string"}. The recommendation must be professional, realistic, and aligned with the group size, location preference, duration, and budget.',
      },
      {
        role: "user",
        content: `Event description: ${description}`,
      },
    ],
  });

  const content = completion.choices[0]?.message.content;

  if (!content) {
    throw new Error("OpenAI returned an empty proposal.");
  }

  return aiProposalSchema.parse(JSON.parse(content));
}
