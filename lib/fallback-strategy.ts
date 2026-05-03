import { SECTION_TITLES, type Strategy, type StrategyInput } from "@/types/strategy";
import { uid } from "@/lib/utils";

const DEFAULT_MARKET = "a narrowly defined early adopter segment";
const DEFAULT_INDUSTRY = "the selected market";
const DEFAULT_BUDGET = "a lean validation budget";
const DEFAULT_GEO = "the strongest accessible launch market";
const DEFAULT_MODEL = "a simple, testable business model";

export function buildFallbackStrategy(input: StrategyInput): Strategy {
  const cleanInput = normalizeInput(input);

  return {
    id: uid(),
    title: buildTitle(cleanInput.idea),
    createdAt: new Date().toISOString(),
    input: cleanInput,
    sections: SECTION_TITLES.map((title, index) => ({
      title,
      summary: buildSummary(title, cleanInput),
      bullets: buildBullets(title, cleanInput, index),
    })),
    executionPlan: Array.from({ length: 30 }, (_, index) => {
      const day = index + 1;

      return {
        day,
        action: buildDayAction(day, cleanInput),
        outcome: buildDayOutcome(day),
      };
    }),
  };
}

function normalizeInput(input: StrategyInput): StrategyInput {
  return {
    ...input,
    idea: input.idea?.trim() || "A new business idea",
    targetMarket: input.targetMarket?.trim() || "",
    budgetRange: input.budgetRange?.trim() || "",
    industry: input.industry?.trim() || "",
    experienceLevel: input.experienceLevel?.trim() || "",
    businessModel: input.businessModel?.trim() || "",
    geographicFocus: input.geographicFocus?.trim() || "",
  };
}

function buildTitle(idea: string) {
  const shortIdea = idea.length > 54 ? `${idea.slice(0, 54).trim()}...` : idea;

  return `${shortIdea} Strategy`;
}

function buildSummary(title: string, input: StrategyInput) {
  const market = input.targetMarket || DEFAULT_MARKET;
  const industry = input.industry || DEFAULT_INDUSTRY;
  const budget = input.budgetRange || DEFAULT_BUDGET;
  const model = input.businessModel || DEFAULT_MODEL;

  const summaries: Record<string, string> = {
    "Executive Summary": `${input.idea} should be treated as a focused market validation play before becoming a broad product build. The strongest path is to prove demand from ${market}, operate within ${budget}, and use ${model} to test willingness to pay quickly.`,

    "Target Audience Segmentation": `The first audience should not be everyone in ${industry}. The strategy should begin with ${market}, then expand only after the product proves repeated pain, clear buying intent, and measurable demand.`,

    "Competitive Landscape": `The competitive environment should be assessed through customer alternatives, not only direct competitors. The key question is what ${market} currently uses instead, why those options fall short, and where ${input.idea} can create a sharper advantage.`,

    "Unique Advantage & Differentiation": `The differentiation strategy should focus on a narrow promise that is easy to understand, hard to ignore, and directly tied to the customer’s urgent problem. The goal is to make ${input.idea} feel more specific, useful, and credible than generic alternatives.`,

    "Monetization Strategy": `The monetization approach should start simple and prove value before adding complexity. For ${input.idea}, the best early pricing logic is to connect the offer directly to saved time, reduced cost, increased revenue, or improved decision-making.`,

    "Go-To-Market Strategy": `The go-to-market strategy should prioritize direct learning over broad awareness. The founder should use targeted outreach, focused content, partnerships, and early pilots to validate messaging before scaling acquisition.`,

    "Marketing Channels & Tactics": `Marketing should begin where trust and attention already exist. Instead of spreading across every channel, ${input.idea} should focus on two or three channels where ${market} actively searches, asks questions, or responds to proof.`,

    "Phased Launch Roadmap": `The launch roadmap should move from validation to prototype, then to pilot, then to controlled public release. Each phase should have a clear success metric so the founder knows whether to continue, adjust, or pause.`,

    "Risk Analysis + Mitigation Plans": `The biggest risks are weak demand, unclear positioning, slow acquisition, limited budget, and building too much before learning enough. Each risk should be tracked with a trigger, owner, mitigation action, and fallback plan.`,

    "Brand Identity Direction": `The brand should communicate clarity, competence, and trust. For ${input.idea}, the visual and verbal identity should make the product feel practical, premium, and built for people who want measurable progress.`,
  };

  return (
    summaries[title] ||
    `${title} should help turn ${input.idea} into a focused, testable, and commercially realistic business strategy.`
  );
}

function buildBullets(title: string, input: StrategyInput, index: number) {
  const market = input.targetMarket || DEFAULT_MARKET;
  const industry = input.industry || DEFAULT_INDUSTRY;
  const budget = input.budgetRange || DEFAULT_BUDGET;
  const geo = input.geographicFocus || DEFAULT_GEO;
  const model = input.businessModel || DEFAULT_MODEL;

  const shared = [
    `Primary market: focus first on ${market}, then expand only after repeatable demand is proven.`,
    `Budget posture: operate within ${budget} by prioritizing validation, distribution, and proof before advanced features.`,
    `Geographic focus: start with ${geo}, where access, trust, and feedback loops are strongest.`,
    `Business model: test ${model} with a simple offer before introducing complex pricing tiers.`,
    `Decision rule: avoid vanity activity; ship only what improves conversion, retention, revenue, or learning.`,
  ];

  const sectionBullets: Record<string, string[]> = {
    "Executive Summary": [
      `Define the business around one urgent customer problem instead of presenting ${input.idea} as a broad solution.`,
      `Use the first 30 days to prove demand, clarify the buyer, and collect evidence that the market wants the offer.`,
      `Treat early traction as investor evidence: interviews, waitlist signups, pilot users, conversion rates, and testimonials.`,
    ],

    "Target Audience Segmentation": [
      `Separate users, buyers, and influencers so messaging speaks to the person who feels the pain and the person who pays.`,
      `Prioritize ${market} if they show urgency, easy reachability, and a clear reason to switch from current alternatives.`,
      `Create one beachhead persona with a specific job title, pain point, budget owner, buying trigger, and desired outcome.`,
    ],

    "Competitive Landscape": [
      `Map competitors into direct competitors, indirect tools, manual workarounds, agencies, spreadsheets, and doing nothing.`,
      `Study how customers currently solve the problem in ${industry}, then position against the biggest frustration in that workflow.`,
      `Build differentiation around speed, clarity, measurable ROI, ease of use, or a more focused customer experience.`,
    ],

    "Unique Advantage & Differentiation": [
      `Create one memorable promise that explains why ${input.idea} is faster, clearer, or more valuable than alternatives.`,
      `Avoid competing only on features; compete on the outcome customers can understand and measure quickly.`,
      `Use proof assets such as before-and-after examples, pilot results, customer quotes, and simple ROI calculations.`,
    ],

    "Monetization Strategy": [
      `Start with one clean pricing offer that matches the value delivered and is easy for early customers to accept.`,
      `Use ${model} as the initial model, but validate willingness to pay before building complex plans or subscriptions.`,
      `Create a premium path later through done-for-you setup, advanced analytics, team seats, consulting, or workflow automation.`,
    ],

    "Go-To-Market Strategy": [
      `Begin with founder-led outreach to collect objections, test messaging, and book conversations with qualified prospects.`,
      `Create a simple landing page that explains the pain, the promise, the audience, the outcome, and the call to action.`,
      `Use pilots or early access offers to turn interest into feedback, testimonials, case studies, and referral momentum.`,
    ],

    "Marketing Channels & Tactics": [
      `Choose channels based on where ${market} already spends attention, not where the founder feels comfortable posting.`,
      `Publish proof-driven content: problem breakdowns, comparison posts, customer stories, teardown posts, and outcome examples.`,
      `Build a small outreach system with targeted lists, personalized messages, follow-ups, and objection tracking.`,
    ],

    "Phased Launch Roadmap": [
      `Phase 1: validate the problem through interviews, competitor research, and demand signals before building deeply.`,
      `Phase 2: create a lightweight prototype, offer page, or service-backed MVP that proves the customer journey.`,
      `Phase 3: launch a controlled pilot, measure results, improve onboarding, then prepare for broader acquisition.`,
    ],

    "Risk Analysis + Mitigation Plans": [
      `Demand risk: if prospects do not respond, narrow the segment, sharpen the pain, or change the offer angle.`,
      `Execution risk: if scope grows too quickly, cut features and focus only on the smallest version that proves value.`,
      `Acquisition risk: if traffic is weak, shift from passive content to direct outreach, partnerships, and community-led distribution.`,
    ],

    "Brand Identity Direction": [
      `Use a brand voice that sounds clear, confident, practical, and commercially serious rather than overly playful or vague.`,
      `Design the product experience around trust signals: clean layout, strong hierarchy, proof, focused copy, and simple navigation.`,
      `Position the brand as a credible operating tool for ${industry}, not just another AI generator.`,
    ],
  };

  const bullets = sectionBullets[title] || [
    shared[index % shared.length],
    shared[(index + 1) % shared.length],
    shared[(index + 2) % shared.length],
  ];

  return bullets.length >= 3 ? bullets : [...bullets, ...shared].slice(0, 3);
}

function buildDayAction(day: number, input: StrategyInput) {
  const market = input.targetMarket || DEFAULT_MARKET;

  if (day <= 5) {
    const actions = [
      `Write a one-sentence problem statement for ${input.idea} and define the exact customer pain it solves.`,
      `Interview 5 potential users from ${market} and document their current workflow, frustrations, and alternatives.`,
      `Research 10 competing solutions, substitutes, or manual workarounds customers already use.`,
      `Identify the strongest buying trigger that would make ${market} actively search for this solution.`,
      `Summarize the validation findings into clear evidence for demand, urgency, and willingness to pay.`,
    ];

    return actions[day - 1];
  }

  if (day <= 10) {
    const actions = [
      `Create a beachhead customer persona with pain points, desired outcomes, objections, and buying criteria.`,
      `Draft three positioning angles and select the clearest one based on urgency, differentiation, and value.`,
      `Write the core offer promise, including the audience, problem, solution, and measurable outcome.`,
      `Design a simple pricing hypothesis connected to time saved, cost reduced, revenue gained, or risk avoided.`,
      `Create a landing page outline with headline, problem, solution, benefits, proof, and call to action.`,
    ];

    return actions[day - 6];
  }

  if (day <= 15) {
    const actions = [
      `Define the smallest MVP or prototype that can prove the promise without overbuilding.`,
      `List the core user journey from first visit to completed value moment.`,
      `Prioritize the first five features using impact, speed, confidence, and effort.`,
      `Prepare a simple demo, wireframe, clickable prototype, or service-backed version of the offer.`,
      `Write the onboarding flow that helps a first user understand the value in less than five minutes.`,
    ];

    return actions[day - 11];
  }

  if (day <= 20) {
    const actions = [
      `Build a prospect list of 50 people or businesses that match the beachhead persona.`,
      `Write three outreach message variations focused on pain, outcome, and curiosity.`,
      `Send the first 20 personalized outreach messages and track opens, replies, objections, and interest.`,
      `Publish one proof-driven content post explaining the problem and why current solutions fall short.`,
      `Book discovery calls or product walkthroughs with the most interested prospects.`,
    ];

    return actions[day - 16];
  }

  if (day <= 25) {
    const actions = [
      `Run the first pilot or guided test with selected users and observe where they get value or confused.`,
      `Collect feedback on the offer, pricing, onboarding, trust, and desired outcomes.`,
      `Turn repeated objections into product improvements, clearer copy, or stronger proof points.`,
      `Create one short case study or before-and-after example from early feedback.`,
      `Refine the MVP, landing page, and outreach message based on real customer language.`,
    ];

    return actions[day - 21];
  }

  const actions = [
    `Prepare a launch checklist covering product, copy, pricing, analytics, outreach, and support.`,
    `Create investor-ready evidence: target market, problem proof, traction signals, roadmap, and business model logic.`,
    `Package the strategy into a clean one-page operating plan for the next 60 days.`,
    `Launch to a controlled audience and measure conversion, activation, feedback quality, and sales conversations.`,
    `Review the 30-day results and decide whether to scale, reposition, narrow the market, or rebuild the offer.`,
  ];

  return actions[day - 26];
}

function buildDayOutcome(day: number) {
  if (day <= 5) {
    return "Clearer customer problem, stronger validation evidence, and reduced market uncertainty.";
  }

  if (day <= 10) {
    return "Sharper positioning, clearer audience definition, and a testable offer strategy.";
  }

  if (day <= 15) {
    return "Focused MVP scope, practical user journey, and reduced risk of overbuilding.";
  }

  if (day <= 20) {
    return "Initial acquisition evidence, real prospect feedback, and stronger messaging data.";
  }

  if (day <= 25) {
    return "Pilot learning, improved offer clarity, and early proof assets for credibility.";
  }

  return "Launch-ready strategy package with measurable next steps and investor-friendly evidence.";
}