import {
  AlertCircle,
  Check,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { AssistantChat } from "@/features/assistant/AssistantChat";
import { assistantBenefits } from "@/mocks/aiAssistant";

export function AiAssistantPage() {
  return (
    <main className="bg-[radial-gradient(520px_300px_at_8%_0%,rgba(37,99,235,0.09),transparent_70%),radial-gradient(500px_320px_at_96%_20%,rgba(124,58,237,0.08),transparent_70%)] py-12 sm:py-20">
      <div className="page-shell">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>
            <Sparkles aria-hidden="true" className="size-3.5" />
            AI Health Assistant
          </Eyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-[-0.05em] text-balance sm:text-5xl">
            A clearer starting point for your care.
          </h1>
          <p className="mt-4 text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            Share your concern in everyday language. DocRev helps you understand
            which kind of care may be most useful next.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <AssistantChat />
          <aside className="space-y-4 lg:sticky lg:top-24">
            <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
              <h2 className="font-display text-base font-extrabold">
                How it helps
              </h2>
              <ul className="mt-4 space-y-4">
                {assistantBenefits.map((benefit) => (
                  <li className="flex gap-3" key={benefit.title}>
                    <span className="grid size-5 shrink-0 place-items-center rounded-md bg-secondary text-secondary-foreground">
                      <Check
                        aria-hidden="true"
                        className="size-3.5 stroke-[3]"
                      />
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-[#bfdbfe] bg-secondary p-5">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-secondary-foreground">
                <ShieldCheck aria-hidden="true" className="size-4" />
                Your privacy matters
              </h2>
              <p className="mt-2 text-xs leading-5 text-[#365baf]">
                Don’t share identifying details or medical records in this demo
                assistant.
              </p>
            </section>
            <section className="rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-5">
              <h2 className="flex items-center gap-2 text-sm font-extrabold text-[#92400e]">
                <AlertCircle aria-hidden="true" className="size-4" />
                Not medical advice
              </h2>
              <p className="mt-2 text-xs leading-5 text-[#a16207]">
                This tool offers general guidance, not a diagnosis. Seek urgent
                care for emergencies.
              </p>
            </section>
            <p className="flex items-center gap-2 px-1 text-xs text-subtle-foreground">
              <MapPin aria-hidden="true" className="size-3.5 text-primary" />
              Doctor suggestions are based on your concern.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}
