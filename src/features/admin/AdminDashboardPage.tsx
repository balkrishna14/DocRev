import { Activity, BadgeCheck, CheckCircle2, Clock3, FileWarning, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { adminMetrics, moderationQueue, verificationQueue } from "@/mocks/admin";
const metricIcons = [Clock3, FileWarning, Users, BadgeCheck];
export function AdminDashboardPage() {
  return (
    <main className="bg-muted pb-16 sm:pb-24">
      <section className="border-b border-border bg-background">
        <div className="page-shell py-9 sm:py-12">
          <p className="text-sm font-bold text-primary">Admin workspace</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-extrabold tracking-[-.04em] sm:text-4xl">
                Platform operations
              </h1>
              <p className="mt-3 text-sm text-muted-foreground">
                Monitor trust, quality, and the health of DocRev's marketplace.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#dcfce7] px-3 py-1.5 text-xs font-extrabold text-[#15803d]">
              <span className="size-1.5 rounded-full bg-success" />
              All systems operational
            </span>
          </div>
        </div>
      </section>
      <div className="page-shell pt-8">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {adminMetrics.map((metric, index) => {
            const Icon = metricIcons[index];
            return (
              <Card className="p-5" key={metric.label}>
                <Icon className="size-5 text-primary" />
                <p className="mt-4 text-sm font-bold text-muted-foreground">
                  {metric.label}
                </p>
                <p className="mt-1 font-display text-3xl font-extrabold">
                  {metric.value}
                </p>
                <p className="mt-2 text-xs font-bold text-success">
                  {metric.change}
                </p>
              </Card>
            );
          })}
        </div>
        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-extrabold">
                  Doctor verification queue
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Profiles awaiting final checks.
                </p>
              </div>
              <Button size="sm" variant="outline">
                View all
              </Button>
            </div>
            <div className="mt-5 divide-y divide-border">
              {verificationQueue.map((item) => (
                <div
                  className="flex flex-wrap items-center gap-3 py-4 first:pt-0 last:pb-0"
                  key={item.name}
                >
                  <span className="grid size-10 place-items-center rounded-xl bg-secondary text-xs font-extrabold text-secondary-foreground">
                    {item.initials}
                  </span>
                  <div className="min-w-35 flex-1">
                    <h3 className="text-sm font-extrabold">{item.name}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {item.specialty} · {item.submitted}
                    </p>
                  </div>
                  <span className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold text-muted-foreground">
                    {item.status}
                  </span>
                  <Button size="sm">Review</Button>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-extrabold">
                  Review moderation
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Signals requiring a human decision.
                </p>
              </div>
              <Button size="sm" variant="outline">
                Open queue
              </Button>
            </div>
            <div className="mt-5 space-y-3">
              {moderationQueue.map((item) => (
                <div
                  className="rounded-xl border border-border p-4"
                  key={item.doctor}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold">{item.doctor}</h3>
                    <span className="text-xs font-bold text-primary">
                      ★ {item.score}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.author}
                  </p>
                  <p className="mt-3 text-xs font-bold text-[#b45309]">
                    {item.flag}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button size="sm">{item.priority}</Button>
                    <Button size="sm" variant="outline">
                      Dismiss
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Card className="p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Activity className="size-5 text-primary" />
              <h2 className="font-display text-xl font-extrabold">
                Trust signals
              </h2>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Verified visit rate", value: "96.4%" },
                { label: "Moderation SLA", value: "2h 18m" },
                { label: "Profile accuracy", value: "99.1%" },
              ].map((item) => (
                <div className="rounded-xl bg-muted p-4" key={item.label}>
                  <p className="font-display text-2xl font-extrabold">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs font-bold text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </Card>
          <Card className="border-[#bfdbfe] bg-secondary p-5 sm:p-6">
            <ShieldCheck className="size-5 text-secondary-foreground" />
            <h2 className="mt-3 font-display text-lg font-extrabold text-secondary-foreground">
              Quality-first operations
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#365baf]">
              Automations identify risk; people make final decisions that affect
              trust and safety.
            </p>
            <Button
              className="mt-5 bg-white text-secondary-foreground hover:bg-white/90"
              size="sm"
            >
              View policy center
            </Button>
          </Card>
        </div>
      </div>
    </main>
  );
}
