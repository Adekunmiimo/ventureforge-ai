import { z } from "zod";

export const strategyInputSchema = z.object({
  idea: z
    .string()
    .trim()
    .min(8, "Business idea must be at least 8 characters.")
    .max(1200, "Business idea is too long."),

  targetMarket: z
    .string()
    .trim()
    .max(300, "Target market is too long.")
    .default(""),

  budgetRange: z
    .string()
    .trim()
    .max(120, "Budget range is too long.")
    .default(""),

  industry: z
    .string()
    .trim()
    .max(160, "Industry is too long.")
    .default(""),

  experienceLevel: z
    .string()
    .trim()
    .max(120, "Experience level is too long.")
    .optional()
    .default(""),

  businessModel: z
    .string()
    .trim()
    .max(160, "Business model is too long.")
    .optional()
    .default(""),

  geographicFocus: z
    .string()
    .trim()
    .max(160, "Geographic focus is too long.")
    .optional()
    .default(""),
});

export const strategySectionSchema = z.object({
  title: z.string().trim().min(2),
  summary: z.string().trim().min(20),
  bullets: z.array(z.string().trim().min(8)).min(3).max(7),
});

export const executionStepSchema = z.object({
  day: z.number().int().min(1).max(30),
  action: z.string().trim().min(10),
  outcome: z.string().trim().min(10),
});

export const strategySchema = z.object({
  title: z.string().trim().min(5).max(120),

  sections: z
    .array(strategySectionSchema)
    .length(10, "Strategy must include exactly 10 sections."),

  executionPlan: z
    .array(executionStepSchema)
    .length(30, "Execution plan must include exactly 30 days."),
});

export type StrategyInputSchema = z.infer<typeof strategyInputSchema>;
export type StrategySchema = z.infer<typeof strategySchema>;
export type StrategySectionSchema = z.infer<typeof strategySectionSchema>;
export type ExecutionStepSchema = z.infer<typeof executionStepSchema>;