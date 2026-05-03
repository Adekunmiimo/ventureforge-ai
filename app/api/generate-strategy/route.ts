import { NextResponse } from "next/server";
import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";

import { strategyInputSchema, strategySchema } from "@/lib/ai-schema";
import { buildFallbackStrategy } from "@/lib/fallback-strategy";
import { uid } from "@/lib/utils";

export async function POST(req: Request) {
  let body: unknown;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      {
        error: "Invalid JSON body.",
        message: "Please send a valid JSON request.",
      },
      { status: 400 }
    );
  }

  const parsedInput = strategyInputSchema.safeParse(body);

  if (!parsedInput.success) {
    return NextResponse.json(
      {
        error: "Invalid strategy input.",
        message: "Please check the form fields and try again.",
        issues: parsedInput.error.flatten(),
      },
      { status: 400 }
    );
  }

  const input = parsedInput.data;

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(buildFallbackStrategy(input), { status: 200 });
  }

  try {
    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      schema: strategySchema,
      temperature: 0.7,
      prompt: `
You are a senior startup strategist, venture analyst, product consultant, and go-to-market operator.

Create an investor-grade business strategy for the following founder input:

${JSON.stringify(input, null, 2)}

Your response must follow the provided schema exactly.

Quality rules:
- Use crisp consulting language.
- Be specific, practical, and commercially realistic.
- Avoid generic business advice.
- Avoid motivational filler.
- Make the strategy useful for a real founder, investor, accelerator, or product team.
- Assume the founder needs clarity, positioning, traction, and execution discipline.
- Use realistic constraints based on the budget, market, business model, experience level, and geographic focus.
- Every bullet should contain an actionable insight, not a vague statement.

The strategy must include exactly 10 sections with these titles:
1. Executive Summary
2. Target Audience Segmentation
3. Competitive Landscape
4. Unique Advantage & Differentiation
5. Monetization Strategy
6. Go-To-Market Strategy
7. Marketing Channels & Tactics
8. Phased Launch Roadmap
9. Risk Analysis + Mitigation Plans
10. Brand Identity Direction

Each section must include:
- A clear summary.
- At least 3 strong tactical bullets.

The execution plan must include exactly 30 daily execution steps.

Each daily execution step must include:
- day
- action
- outcome

The 30-day plan should move logically through:
Days 1-5: research and validation
Days 6-10: positioning and offer design
Days 11-15: MVP or prototype planning
Days 16-20: acquisition and outreach
Days 21-25: pilot testing and feedback
Days 26-30: launch preparation and investor-ready packaging
      `,
    });

    return NextResponse.json(
      {
        id: uid(),
        createdAt: new Date().toISOString(),
        input,
        ...object,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("AI strategy generation failed:", error);

    return NextResponse.json(buildFallbackStrategy(input), {
      status: 200,
    });
  }
}