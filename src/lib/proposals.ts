import type { VenueProposal, VenueProposalRow } from "@/types/proposal";

export function mapProposalRow(row: VenueProposalRow): VenueProposal {
  return {
    id: row.id,
    userRequest: row.user_request,
    venueName: row.venue_name,
    location: row.location,
    estimatedCost: row.estimated_cost,
    whyItFits: row.why_it_fits,
    createdAt: row.created_at,
  };
}
