import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import type { Strategy } from "@/types/strategy";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function uid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 10)}`;
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function safeFilename(value: string, fallback = "ventureforge-strategy") {
  const filename = slugify(value);

  return filename || fallback;
}

export function strategyToText(strategy: Strategy) {
  const lines = [
    strategy.title,
    `Created: ${new Date(strategy.createdAt).toLocaleString()}`,
    "",
    "Business Idea",
    strategy.input.idea,
    "",
    "Strategy Sections",
    "",
    ...strategy.sections.flatMap((section, index) => [
      `${index + 1}. ${section.title}`,
      section.summary,
      "",
      ...section.bullets.map((bullet) => `- ${bullet}`),
      "",
    ]),
    "30-Day Execution Plan",
    "",
    ...strategy.executionPlan.map(
      (step) => `Day ${step.day}: ${step.action} — ${step.outcome}`
    ),
  ];

  return lines.join("\n");
}

export async function copyText(text: string) {
  if (typeof navigator === "undefined" || !navigator.clipboard) {
    throw new Error("Clipboard is not available in this environment.");
  }

  await navigator.clipboard.writeText(text);
}

export function downloadText(filename: string, content: string) {
  if (typeof document === "undefined") return;

  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = `${safeFilename(filename)}.txt`;
  anchor.style.display = "none";

  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();

  URL.revokeObjectURL(url);
}

export function truncateText(value: string, maxLength = 80) {
  if (value.length <= maxLength) return value;

  return `${value.slice(0, maxLength).trim()}...`;
}

export function clampNumber(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}