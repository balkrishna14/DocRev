import { ArrowUpRight, HeartPulse, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const values = [
  { icon: HeartPulse, label: "Patient-first clarity", color: "text-primary" },
  { icon: ShieldCheck, label: "Trusted care signals", color: "text-success" },
  {
    icon: Sparkles,
    label: "Helpful by design",
    color: "text-accent-foreground",
  },
];

export function DesignSystemPreview() {
  return (
    <main className="min-h-screen bg-[radial-gradient(500px_300px_at_18%_0%,rgba(37,99,235,0.09),transparent_70%),radial-gradient(500px_300px_at_88%_12%,rgba(124,58,237,0.08),transparent_70%)] py-16 sm:py-24">
      <motion.section
        animate={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="page-shell"
      >
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>
            <Sparkles aria-hidden="true" className="size-3.5" />
            DocRev foundation
          </Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-[-0.04em] text-balance sm:text-5xl">
            Care begins with <span className="gradient-text">confidence.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">
            A calm, trustworthy visual language for every decision in the
            patient journey.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
          {values.map(({ icon: Icon, label, color }) => (
            <Card key={label} className="p-5">
              <Icon aria-hidden="true" className={`size-5 ${color}`} />
              <p className="mt-4 text-sm font-bold">{label}</p>
            </Card>
          ))}
        </div>

        <Card className="mx-auto mt-6 max-w-4xl overflow-hidden">
          <div className="grid md:grid-cols-[1.15fr_0.85fr]">
            <CardHeader className="p-6 sm:p-8">
              <Eyebrow className="w-fit">Component language</Eyebrow>
              <CardTitle className="mt-3 text-2xl">
                Clear hierarchy, gentle depth.
              </CardTitle>
              <CardDescription>
                Blue establishes trust, violet adds warmth, and airy surfaces
                keep complex healthcare choices approachable.
              </CardDescription>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button>
                  Primary action <ArrowUpRight aria-hidden="true" />
                </Button>
                <Button variant="outline">Secondary action</Button>
              </div>
            </CardHeader>
            <CardContent className="flex items-center bg-muted p-6 sm:p-8">
              <div className="w-full rounded-lg border border-dashed border-border bg-background p-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-subtle-foreground">
                  Core tokens
                </p>
                <div className="mt-4 flex gap-2">
                  <span
                    className="size-8 rounded-full bg-primary"
                    title="Primary blue"
                  />
                  <span
                    className="size-8 rounded-full bg-[#7c3aed]"
                    title="Violet gradient stop"
                  />
                  <span
                    className="size-8 rounded-full bg-success"
                    title="Success green"
                  />
                  <span
                    className="size-8 rounded-full bg-warning"
                    title="Warning amber"
                  />
                </div>
              </div>
            </CardContent>
          </div>
        </Card>
      </motion.section>
    </main>
  );
}
