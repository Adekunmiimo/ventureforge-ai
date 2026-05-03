"use client";

import Link from "next/link";
import { Archive, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";

import { Sidebar } from "@/components/layout/sidebar";
import { StrategyCard } from "@/components/strategy/strategy-card";
import { EmptyState } from "@/components/strategy/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useStrategyStore } from "@/store/strategy-store";

export default function SavedPage() {
  const strategies = useStrategyStore((s) => s.strategies);
  const [query, setQuery] = useState("");

  const filteredStrategies = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) return strategies;

    return strategies.filter((strategy) => {
      const title = strategy.title.toLowerCase();
      const idea = strategy.input.idea.toLowerCase();
      const industry = strategy.input.industry?.toLowerCase() || "";
      const targetMarket = strategy.input.targetMarket?.toLowerCase() || "";

      return (
        title.includes(searchTerm) ||
        idea.includes(searchTerm) ||
        industry.includes(searchTerm) ||
        targetMarket.includes(searchTerm)
      );
    });
  }, [query, strategies]);

  return (
    <main className="min-h-screen bg-background">
      <div className="flex">
        <Sidebar />

        <section className="flex-1 px-4 py-10 md:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                  Strategy Library
                </span>

                <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
                  Saved Strategies
                </h1>

                <p className="mt-3 max-w-2xl text-muted-foreground">
                  Browse, search, and reopen your locally saved business
                  strategy blueprints.
                </p>
              </div>

              <Button asChild size="lg" className="w-full sm:w-fit">
                <Link href="/create">
                  <Plus size={18} />
                  New Strategy
                </Link>
              </Button>
            </div>

            <Card className="mt-10 p-5">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Archive size={20} />
                  </div>

                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Total saved
                    </p>
                    <h2 className="text-2xl font-black">
                      {strategies.length}{" "}
                      {strategies.length === 1 ? "strategy" : "strategies"}
                    </h2>
                  </div>
                </div>

                <div className="relative w-full md:max-w-sm">
                  <Search
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by title, idea, market, or industry..."
                    className="pl-11"
                  />
                </div>
              </div>
            </Card>

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {filteredStrategies.length ? (
                filteredStrategies.map((strategy) => (
                  <StrategyCard key={strategy.id} strategy={strategy} />
                ))
              ) : strategies.length ? (
                <div className="md:col-span-2 xl:col-span-3">
                  <EmptyState
                    title="No matching strategies found"
                    body="Try searching with another keyword, industry, market, or idea."
                  />
                </div>
              ) : (
                <div className="md:col-span-2 xl:col-span-3">
                  <EmptyState />
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}