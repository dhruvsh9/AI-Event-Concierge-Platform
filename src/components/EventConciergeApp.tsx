"use client";

import { useEffect, useState } from "react";
import { EventSearchForm } from "@/components/EventSearchForm";
import { LoadingPlanner } from "@/components/LoadingPlanner";
import { ProposalCard } from "@/components/ProposalCard";
import { ProposalHistory } from "@/components/ProposalHistory";
import type { VenueProposal } from "@/types/proposal";

export function EventConciergeApp() {
  const [description, setDescription] = useState("");
  const [proposals, setProposals] = useState<VenueProposal[]>([]);
  const [currentProposal, setCurrentProposal] = useState<VenueProposal | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadProposals() {
      try {
        const response = await fetch("/api/proposals");
        const payload = await response.json();

        if (!response.ok) {
          throw new Error(payload.error ?? "Unable to load previous proposals.");
        }

        if (isMounted) {
          setProposals(payload.proposals);
          setCurrentProposal(payload.proposals[0] ?? null);
        }
      } catch (loadError) {
        if (isMounted) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : "Unable to load previous proposals.",
          );
        }
      } finally {
        if (isMounted) {
          setIsHistoryLoading(false);
        }
      }
    }

    loadProposals();

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleSubmit() {
    setError(null);
    setIsLoading(true);

    try {
      const response = await fetch("/api/propose-venue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error ?? "Unable to generate proposal.");
      }

      setCurrentProposal(payload.proposal);
      setProposals((existing) => [payload.proposal, ...existing]);
      setDescription("");
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Unable to generate proposal.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#dbeafe,transparent_34%),linear-gradient(135deg,#f8fafc_0%,#eef2ff_45%,#f8fafc_100%)] px-5 py-8 text-slate-950 md:px-10 md:py-12">
      <div className="mx-auto max-w-6xl">
        <section className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-blue-700">
              AI Event Concierge
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-slate-950 md:text-6xl">
              Turn an offsite idea into a board-ready venue proposal.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              Describe the team size, destination style, duration, and budget. OpenAI will
              create a structured venue recommendation and save it to your proposal history.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/80 bg-white/70 p-5 shadow-sm backdrop-blur">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-2xl bg-slate-950 px-3 py-4 text-white">
                <p className="text-2xl font-semibold">1</p>
                <p className="mt-1 text-xs text-slate-300">AI proposal</p>
              </div>
              <div className="rounded-2xl bg-white px-3 py-4 text-slate-900 shadow-sm">
                <p className="text-2xl font-semibold">4</p>
                <p className="mt-1 text-xs text-slate-500">Key fields</p>
              </div>
              <div className="rounded-2xl bg-white px-3 py-4 text-slate-900 shadow-sm">
                <p className="text-2xl font-semibold">24/7</p>
                <p className="mt-1 text-xs text-slate-500">Saved history</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <EventSearchForm
            description={description}
            isLoading={isLoading}
            onDescriptionChange={setDescription}
            onSubmit={handleSubmit}
          />
        </section>

        <div className="mt-6 grid gap-4">
          {isLoading ? <LoadingPlanner /> : null}
          {error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          ) : null}
        </div>

        <section className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold tracking-tight">Current proposal</h2>
            </div>
            {currentProposal ? (
              <ProposalCard proposal={currentProposal} featured />
            ) : (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 p-8 text-slate-500">
                Generate a proposal to see OpenAI&apos;s recommended venue, estimated cost,
                location, and fit rationale.
              </div>
            )}
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold tracking-tight">Previous searches</h2>
              {isHistoryLoading ? (
                <span className="text-sm text-slate-500">Loading...</span>
              ) : null}
            </div>
            <ProposalHistory proposals={proposals} />
          </div>
        </section>
      </div>
    </main>
  );
}
