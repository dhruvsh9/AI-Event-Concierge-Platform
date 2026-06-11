import { mapProposalRow } from "@/lib/proposals";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";
import type { VenueProposalRow } from "@/types/proposal";

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("venue_proposals")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    return Response.json({
      proposals: (data as VenueProposalRow[]).map(mapProposalRow),
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to load proposals.";

    return Response.json({ error: message }, { status: 400 });
  }
}
