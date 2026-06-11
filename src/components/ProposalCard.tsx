import type { VenueProposal } from "@/types/proposal";

type ProposalCardProps = {
  proposal: VenueProposal;
  featured?: boolean;
};

export function ProposalCard({ proposal, featured = false }: ProposalCardProps) {
  const date = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(proposal.createdAt));

  return (
    <article
      className={`rounded-3xl border bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md ${
        featured ? "border-blue-200 ring-4 ring-blue-50" : "border-slate-200"
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
            {featured ? "Current proposal" : "Saved proposal"}
          </p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            {proposal.venueName}
          </h3>
        </div>
        <div className="rounded-2xl bg-slate-950 px-4 py-3 text-white">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-300">Estimate</p>
          <p className="mt-1 text-lg font-semibold">{proposal.estimatedCost}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Location
          </p>
          <p className="mt-2 font-medium text-slate-900">{proposal.location}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            Original request
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-700">{proposal.userRequest}</p>
        </div>
      </div>

      <div className="mt-4 rounded-2xl border border-slate-100 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
          Why it fits
        </p>
        <p className="mt-2 leading-7 text-slate-700">{proposal.whyItFits}</p>
      </div>

      <p className="mt-5 text-xs text-slate-400">Generated {date}</p>
    </article>
  );
}
