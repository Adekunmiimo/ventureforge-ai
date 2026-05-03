"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Brain, Target, TrendingUp, Calendar } from "lucide-react";

const stages = [
  { text: "Analyzing your idea…", icon: Brain },
  { text: "Mapping competitors…", icon: Target },
  { text: "Building strategy layers…", icon: Sparkles },
  { text: "Designing monetization paths…", icon: TrendingUp },
  { text: "Preparing execution roadmap…", icon: Calendar }
];

export function LoadingExperience() {
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStage((prev) => (prev + 1) % stages.length);
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  const { text, icon: Icon } = stages[currentStage];

  return (
    <div className="mx-auto max-w-2xl py-24 text-center">
      <motion.div
        key={currentStage}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/20 to-green-500/20 shadow-glow"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Icon className="h-10 w-10 text-primary" />
        </motion.div>
      </motion.div>

      <motion.h2
        key={`text-${currentStage}`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="text-3xl font-bold"
      >
        {text}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-3 text-muted-foreground"
      >
        Your strategic blueprint is being assembled into structured sections.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-12 space-y-4"
      >
        {[1, 2, 3, 4].map((index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            className="flex items-center gap-4 rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm"
          >
            <div className="h-3 w-3 animate-pulse rounded-full bg-primary/60" />
            <div className="flex-1 space-y-2">
              <div className="h-4 animate-pulse rounded bg-muted" style={{ width: `${Math.random() * 40 + 60}%` }} />
              <div className="h-3 animate-pulse rounded bg-muted/60" style={{ width: `${Math.random() * 30 + 50}%` }} />
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="mt-8"
      >
        <div className="flex justify-center">
          <div className="flex space-x-2">
            {stages.map((_, index) => (
              <div
                key={index}
                className={`h-2 w-2 rounded-full transition-colors ${
                  index === currentStage ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
