"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { ActionBar } from "@/components/strategy/action-bar";
import { StrategySection } from "@/components/strategy/strategy-section";
import { Button } from "@/components/ui/button";
import { useStrategyStore } from "@/store/strategy-store";

export default function StrategyDetailPage() {
  const params = useParams<{ id: string }>();
  const strategies = useStrategyStore((state) => state.strategies);
  const current = useStrategyStore((state) => state.current);

  const strategy =
    strategies.find((item) => item.id === params.id) ||
    (current?.id === params.id ? current : undefined);

  if (!strategy) {
    notFound();
  }

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <Button asChild variant="secondary">
          <Link href="/dashboard">
            <ArrowLeft size={16} />
            Back to Dashboard
          </Link>
        </Button>

        <section className="mt-10 rounded-[2rem] border border-border bg-card/70 p-6 shadow-sm backdrop-blur sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Strategy Blueprint
          </p>

          <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
            {strategy.title}
          </h1>

          <p className="mt-4 max-w-3xl leading-8 text-muted-foreground">
            {strategy.input.idea}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-border bg-background/60 p-4">
              <p className="text-xs text-muted-foreground">Industry</p>
              <p className="mt-2 font-semibold">
                {strategy.input.industry || "Not specified"}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4">
              <p className="text-xs text-muted-foreground">Target Market</p>
              <p className="mt-2 font-semibold">
                {strategy.input.targetMarket || "Not specified"}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4">
              <p className="text-xs text-muted-foreground">Business Model</p>
              <p className="mt-2 font-semibold">
                {strategy.input.businessModel || "Not specified"}
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-background/60 p-4">
              <p className="text-xs text-muted-foreground">Budget</p>
              <p className="mt-2 font-semibold">
                {strategy.input.budgetRange || "Not specified"}
              </p>
            </div>
          </div>
        </section>

        <section className="mt-10 space-y-5">
          {strategy.sections.map((section, index) => (
            <StrategySection
              key={`${section.title}-${index}`}
              section={section}
              index={index}
            />
          ))}
        </section>

        <section className="mt-10 rounded-[2rem] border border-border bg-card/70 p-6 shadow-sm backdrop-blur sm:p-10">
          <h2 className="text-3xl font-black tracking-tight">
            30-Day Execution Plan
          </h2>

          <p className="mt-3 text-muted-foreground">
            A practical daily roadmap for validation, launch preparation, and
            early traction.
          </p>

          <div className="mt-8 grid gap-4">
            {strategy.executionPlan.map((step) => (
              <div
                key={step.day}
                className="rounded-2xl border border-border bg-background/60 p-5"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 font-bold text-primary">
                    {step.day}
                  </div>

                  <div>
                    <h3 className="font-bold">Day {step.day}</h3>
                    <p className="mt-2 leading-7 text-muted-foreground">
                      {step.action}
                    </p>
                    <p className="mt-3 text-sm font-medium text-accent">
                      Outcome: {step.outcome}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <ActionBar strategy={strategy} />
      </div>
    </main>
  );
}