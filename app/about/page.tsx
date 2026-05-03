import { Card } from "@/components/ui/card";
import { Brain, Layers, Sparkles, Workflow } from "lucide-react";

const features = [
  {
    title: "AI Product Architecture",
    description:
      "Built around guided intake, structured prompts, schema-based AI output, and reusable strategy modules.",
    icon: Brain,
  },
  {
    title: "Premium SaaS Design",
    description:
      "A polished interface with strong spacing, dark-mode support, responsive cards, and investor-grade presentation.",
    icon: Sparkles,
  },
  {
    title: "Structured Output Engine",
    description:
      "Transforms raw founder ideas into organized sections, execution plans, risks, positioning, and GTM direction.",
    icon: Layers,
  },
  {
    title: "Operator-Ready Execution",
    description:
      "Designed to move users from idea to action with saved workspaces, exports, and clear daily execution steps.",
    icon: Workflow,
  },
];

export default function About() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-20 sm:py-28">
      <section className="mx-auto max-w-4xl text-center">
        <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
          About VentureForge AI
        </span>

        <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
          A strategy operating system for{" "}
          <span className="gradient-text">serious founders.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
          VentureForge AI is designed as a fundable SaaS concept that turns raw
          business ideas into structured, investor-ready strategy blueprints.
          It combines guided intake, AI-generated strategy, saved workspaces,
          exportable plans, and a premium product experience.
        </p>
      </section>

      <section className="mt-16 grid gap-5 md:grid-cols-2">
        {features.map(({ title, description, icon: Icon }) => (
          <Card key={title} className="group p-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary/20">
              <Icon size={22} />
            </div>

            <h2 className="mt-6 text-2xl font-bold tracking-tight">{title}</h2>

            <p className="mt-3 leading-7 text-muted-foreground">
              {description}
            </p>
          </Card>
        ))}
      </section>

      <section className="mt-16 rounded-[2rem] border border-border bg-card/70 p-8 text-center shadow-sm backdrop-blur sm:p-10">
        <h2 className="text-3xl font-black tracking-tight">
          Built like a real SaaS product, not a demo page.
        </h2>

        <p className="mx-auto mt-4 max-w-3xl leading-7 text-muted-foreground">
          The project uses Next.js App Router, TypeScript, Tailwind CSS,
          shadcn-style UI primitives, Framer Motion, Vercel AI SDK, OpenAI,
          Zustand, and LocalStorage to create a realistic full-stack product
          experience.
        </p>
      </section>
    </main>
  );
}