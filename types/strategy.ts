export type StrategyInput = { idea: string; targetMarket: string; budgetRange: string; industry: string; experienceLevel?: string; businessModel?: string; geographicFocus?: string };
export type StrategySection = { title: string; summary: string; bullets: string[] };
export type Strategy = { id: string; title: string; createdAt: string; input: StrategyInput; sections: StrategySection[]; executionPlan: { day: number; action: string; outcome: string }[] };
export const SECTION_TITLES = ["Executive Summary","Target Audience Segmentation","Competitive Landscape","Unique Advantage & Differentiation","Monetization Strategy","Go-To-Market Strategy","Marketing Channels & Tactics","Phased Launch Roadmap","Risk Analysis + Mitigation Plans","Brand Identity Direction"];
