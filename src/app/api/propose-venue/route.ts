import { generateVenueProposal } from "@/lib/openai";
import { mapProposalRow } from "@/lib/proposals";
import { proposalInputSchema } from "@/lib/schemas";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import type { VenueProposalRow } from "@/types/proposal";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { description } = proposalInputSchema.parse(body);
    const proposal = await generateVenueProposal(description);
    const supabase = getSupabaseAdmin();

    const { data, error } = await supabase
      .from("venue_proposals")
      .insert({
        user_request: description,
        venue_name: proposal.venueName,
        location: proposal.location,
        estimated_cost: proposal.estimatedCost,
        why_it_fits: proposal.whyItFits,
      })
      .select()
      .single();

    if (error) {
      throw error;
    }

    return Response.json(
      { proposal: mapProposalRow(data as VenueProposalRow) },
      { status: 201 },
    );
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to generate a venue proposal.";

    return Response.json({ error: message }, { status: 400 });
  }
}
