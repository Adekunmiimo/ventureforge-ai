import { StepFormWizard } from "@/components/wizard/step-form-wizard";

export default function CreatePage() {
  return (
    <main className="relative min-h-screen px-4 py-16 sm:py-20">
      
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 right-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl">
        
        {/* Header Section */}
        <div className="mb-12 text-center">
          <span className="inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            Strategy Builder
          </span>

          <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl">
            Build your{" "}
            <span className="gradient-text">
              investor-ready strategy
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-7 text-muted-foreground">
            Answer a few focused questions and VentureForge AI will generate a
            structured, actionable business strategy tailored to your idea.
          </p>
        </div>

        {/* Wizard Container */}
        <div className="rounded-[2rem] border border-border bg-card/70 p-4 shadow-sm backdrop-blur sm:p-6">
          <StepFormWizard />
        </div>

        {/* Footer Hint */}
        <div className="mt-10 text-center text-sm text-muted-foreground">
          Takes less than 2 minutes • No fluff • Real execution plan
        </div>
      </div>
    </main>
  );
}