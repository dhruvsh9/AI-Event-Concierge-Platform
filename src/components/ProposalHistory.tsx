import { ProposalCard } from "@/components/ProposalCard";
import type { VenueProposal } from "@/types/proposal";

type ProposalHistoryProps = {
  proposals: VenueProposal[];
};

export function ProposalHistory({ proposals }: ProposalHistoryProps) {
  if (proposals.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-center text-slate-500">
        Your previous venue searches will appear here after the first proposal.
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      {proposals.map((proposal) => (
        <ProposalCard key={proposal.id} proposal={proposal} />
      ))}
    </div>
  );
}
