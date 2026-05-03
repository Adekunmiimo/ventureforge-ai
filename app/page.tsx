"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Copy,
  FileText,
  Layers,
  Moon,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";

import { Hero } from "@/components/landing/hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Brain,
    title: "Guided Wizard, Not a Boring Form",
    description:
      "A focused step-by-step experience that feels like working with a senior strategy consultant.",
  },
  {
    icon: FileText,
    title: "Structured AI Strategy Output",
    description:
      "Generate clear strategy sections covering audience, positioning, GTM, monetization, risk, and execution.",
  },
  {
    icon: Layers,
    title: "Reusable Strategy Modules",
    description:
      "Break large business ideas into practical strategy layers that can be saved, reviewed, and reused.",
  },
  {
    icon: Copy,
    title: "Copy, Export, Regenerate, Save",
    description:
      "Give users full control over their strategy with simple actions for copying, exporting, saving, and improving output.",
  },
  {
    icon: Moon,
    title: "Premium Dark Mode SaaS UI",
    description:
      "A polished, founder-focused interface designed for serious product presentations and portfolio quality.",
  },
  {
    icon: Shield,
    title: "Fallback Strategy System",
    description:
      "When the AI API is unavailable, the app still returns a structured fallback strategy instead of breaking.",
  },
];

const workflow = [
  "Describe your business idea",
  "Define your market and model",
  "Generate your strategy blueprint",
  "Save, export, and execute",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <Hero />

      <section className="mx-auto max-w-7xl px-4 pb-24 pt-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <Sparkles size={15} />
            Product Features
          </span>

          <h2 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl">
            Built for{" "}
            <span className="gradient-text">serious builders</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
            Every feature is designed for founders, consultants, product
            builders, and operators who need more than a generic business plan.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                viewport={{ once: true }}
              >
                <Card className="group h-full p-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                        <Icon size={23} />
                      </div>

                      <CardTitle className="text-xl leading-tight">
                        {feature.title}
                      </CardTitle>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="leading-7 text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-24">
        <div className="grid gap-8 rounded-[2rem] border border-border bg-card/70 p-6 shadow-sm backdrop-blur md:grid-cols-2 md:p-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
              <Target size={15} />
              How it works
            </span>

            <h2 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">
              From raw idea to execution-ready strategy.
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              VentureForge AI helps users move through a practical strategy
              process: clarify the idea, define the market, generate structured
              output, and turn the plan into action.
            </p>

            <Button asChild size="lg" className="mt-8">
              <Link href="/create">
                Start Building
                <ArrowRight size={18} />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {workflow.map((item, index) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-2xl border border-border bg-background/60 p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  {index + 1}
                </div>

                <div>
                  <h3 className="font-bold">{item}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Step {index + 1} of the VentureForge strategy flow.
                  </p>
                </div>

                <CheckCircle2 className="ml-auto text-accent" size={20} />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-28">
        <div className="rounded-[2rem] border border-primary/20 bg-primary/10 p-8 text-center sm:p-12">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 text-primary">
            <TrendingUp size={28} />
          </div>

          <h2 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">
            Ready to forge your next business strategy?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-muted-foreground">
            Use the builder to generate an investor-ready strategy with clear
            sections, practical recommendations, and a 30-day execution plan.
          </p>

          <Button asChild size="lg" className="mt-8">
            <Link href="/create">
              Create Strategy
              <ArrowRight size={18} />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}