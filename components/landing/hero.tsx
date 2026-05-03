"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, Target, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:py-32">
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
                <Sparkles size={14} />
                AI Strategy Consultant for Serious Builders
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
            >
              Turn raw ideas into{" "}
              <span className="gradient-text">investor-ready</span>{" "}
              execution plans.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-6 text-lg leading-8 text-muted-foreground max-w-2xl"
            >
              VentureForge AI transforms vague business concepts into comprehensive strategies
              covering positioning, monetization, GTM, risk mitigation, branding, and actionable
              30-day operating plans.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-3"
            >
              <Button size="lg" asChild className="group">
                <Link href="/create">
                  Forge a Strategy
                  <ArrowRight className="ml-2 transition-transform group-hover:translate-x-1" size={18} />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/dashboard">View Dashboard</Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-10 grid gap-4 sm:grid-cols-3"
            >
              {[
                { icon: Target, text: "Structured JSON AI Output" },
                { icon: Zap, text: "Local Saved Strategies" },
                { icon: Sparkles, text: "Premium SaaS UX" }
              ].map(({ icon: Icon, text }, index) => (
                <motion.div
                  key={text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  className="flex items-center gap-3 text-sm text-muted-foreground"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="font-medium">{text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Strategy Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center justify-center lg:justify-end"
          >
            <div className="glass relative w-full max-w-md rounded-3xl p-6 shadow-2xl">
              <div className="absolute -top-3 -right-3 h-6 w-6 rounded-full bg-accent/20 backdrop-blur-sm" />
              <div className="absolute -bottom-3 -left-3 h-4 w-4 rounded-full bg-primary/20 backdrop-blur-sm" />

              <div className="rounded-2xl bg-card/50 p-6 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Sparkles size={16} className="text-primary" />
                  Strategic Blueprint
                </div>

                <h3 className="text-xl font-bold mb-6">Premium AI Consulting Engine</h3>

                {[
                  { title: "Executive Summary", desc: "Clear strategic overview with key insights" },
                  { title: "Competitive Landscape", desc: "Market analysis and positioning strategy" },
                  { title: "Monetization Strategy", desc: "Revenue models and pricing frameworks" },
                  { title: "30-Day Execution Plan", desc: "Actionable roadmap with milestones" }
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="mb-4 rounded-xl border border-border/50 bg-muted/30 p-4 backdrop-blur-sm hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-sm">{item.title}</span>
                      <span className="text-xs text-accent font-mono bg-accent/10 px-2 py-1 rounded">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
