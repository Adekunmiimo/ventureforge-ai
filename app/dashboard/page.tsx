"use client";

import Link from "next/link";
import { ArrowRight, BarChart3, CalendarDays, FolderKanban, Plus } from "lucide-react";

import { Sidebar } from "@/components/layout/sidebar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StrategyCard } from "@/components/strategy/strategy-card";
import { EmptyState } from "@/components/strategy/empty-state";
import { useStrategyStore } from "@/store/strategy-store";

export default function Dashboard() {
  const strategies = useStrategyStore((s) => s.strategies);

  const recentStrategies = strategies.slice(0, 6);
  const executionSteps = strategies.length * 30;
  const latestStrategy = strategies[0];

  return (
    <main className="min-h-screen bg-background">
      <div className="flex">
        <Sidebar />

        <section className="flex-1 px-4 py-10 md:px-10">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
                  Founder Command Center
                </span>

                <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
                  Command Center
                </h1>

                <p className="mt-3 max-w-2xl text-muted-foreground">
                  Track saved strategies, review execution plans, and continue
                  building investor-ready business blueprints.
                </p>
              </div>

              <Button asChild size="lg" className="w-full sm:w-fit">
                <Link href="/create">
                  <Plus size={18} />
                  New Strategy
                </Link>
              </Button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-muted-foreground">
                    Saved strategies
                  </p>
                  <FolderKanban size={20} className="text-primary" />
                </div>
                <b className="mt-4 block text-5xl tracking-tight">
                  {strategies.length}
                </b>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-muted-foreground">
                    Execution steps
                  </p>
                  <BarChart3 size={20} className="text-primary" />
                </div>
                <b className="mt-4 block text-5xl tracking-tight">
                  {executionSteps}
                </b>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-muted-foreground">
                    Strategy mode
                  </p>
                  <CalendarDays size={20} className="text-primary" />
                </div>
                <b className="mt-4 block text-2xl tracking-tight">
                  Investor-grade
                </b>
              </Card>

              <Card className="p-6">
                <p className="text-sm font-medium text-muted-foreground">
                  Latest strategy
                </p>

                {latestStrategy ? (
                  <>
                    <h3 className="mt-4 line-clamp-2 text-lg font-bold">
                      {latestStrategy.title}
                    </h3>
                    <Link
                      href={`/strategy/${latestStrategy.id}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                    >
                      Open strategy
                      <ArrowRight size={15} />
                    </Link>
                  </>
                ) : (
                  <p className="mt-4 text-sm text-muted-foreground">
                    No strategy created yet.
                  </p>
                )}
              </Card>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-black tracking-tight">
                  Recent Strategies
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your latest saved strategy blueprints.
                </p>
              </div>

              {strategies.length > 6 && (
                <Button asChild variant="secondary">
                  <Link href="/saved">
                    View all
                    <ArrowRight size={16} />
                  </Link>
                </Button>
              )}
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {recentStrategies.length ? (
                recentStrategies.map((strategy) => (
                  <StrategyCard key={strategy.id} strategy={strategy} />
                ))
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