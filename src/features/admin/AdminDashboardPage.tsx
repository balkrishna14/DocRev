import { Activity, BadgeCheck, CheckCircle2, Clock3, FileWarning, ShieldCheck, Trash2, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { adminApi, auth, type Doctor, type Review } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/toast";

const metricIcons = [Clock3, FileWarning, Users, BadgeCheck];

type AdminData = {
  metrics: { doctors: number; reviews: number; users: number; unverified: number; unmoderated: number };
  pendingDoctors: Doctor[];
  recentReviews: Review[];
};

export function AdminDashboardPage() {
  const { user } = useAuth();
  const { success, error: toastError, info } = useToast();
  const [data, setData] = useState<AdminData>();
  const [error, setError] = useState("");
  const [actionLoadingId, setActionLoadingId] = useState<string | null>(null);

  const loadAdminData = () => {
    if (auth.token) {
      adminApi.statistics()
        .then(setData)
        .catch((e) => setError(e instanceof Error ? e.message : "Unable to load admin data"));
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  if (!auth.token) return <Navigate replace to="/auth/login" />;
  if (user && user.role !== "admin") return <Navigate replace to="/dashboard" />;

  if (!data && !error)
    return <div className="page-shell py-20 text-center text-sm text-muted-foreground animate-pulse">Loading platform operations…</div>;
  if (!data)
    return <div className="page-shell py-16 text-sm text-red-700">{error}</div>;

  const handleVerifyDoctor = async (id: string, name: string) => {
    setActionLoadingId(id);
    try {
      await adminApi.verifyDoctor(id);
      setData((prev) =>
        prev
          ? {
              ...prev,
              metrics: {
                ...prev.metrics,
                unverified: Math.max(0, prev.metrics.unverified - 1),
              },
              pendingDoctors: prev.pendingDoctors.filter((d) => d._id !== id),
            }
          : undefined,
      );
      success("Doctor verified!", `${name}'s profile is now published and verified.`);
    } catch (e) {
      toastError("Verification failed", e instanceof Error ? e.message : "Error verifying doctor");
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleModerateReview = async (id: string) => {
    setActionLoadingId(id);
    try {
      await adminApi.moderateReview(id);
      setData((prev) =>
        prev
          ? {
              ...prev,
              metrics: {
                ...prev.metrics,
                unmoderated: Math.max(0, prev.metrics.unmoderated - 1),
              },
              recentReviews: prev.recentReviews.filter((r) => r._id !== id),
            }
          : undefined,
      );
      success("Review approved!", "Review marked as moderated and visible to patients.");
    } catch (e) {
      toastError("Action failed", e instanceof Error ? e.message : "Error moderating review");
    } finally {
      setActionLoadingId(null);
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!window.confirm("Permanently remove this review from the platform?")) return;
    setActionLoadingId(id);
    try {
      await adminApi.deleteReview(id);
      setData((prev) =>
        prev
          ? {
              ...prev,
              metrics: {
                ...prev.metrics,
                reviews: Math.max(0, prev.metrics.reviews - 1),
                unmoderated: Math.max(0, prev.metrics.unmoderated - 1),
              },
              recentReviews: prev.recentReviews.filter((r) => r._id !== id),
            }
          : undefined,
      );
      info("Review removed", "Review permanently deleted from marketplace.");
    } catch (e) {
      toastError("Delete failed", e instanceof Error ? e.message : "Error deleting review");
    } finally {
      setActionLoadingId(null);
    }
  };

  const adminMetrics = [
    { label: "Pending verifications", value: data.metrics.unverified },
    { label: "Reviews awaiting moderation", value: data.metrics.unmoderated },
    { label: "Published doctors", value: data.metrics.doctors - data.metrics.unverified },
    { label: "Verified reviews", value: data.metrics.reviews - data.metrics.unmoderated },
  ];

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
                Monitor trust, quality, and the operational health of DocRev's medical network.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-950/60 px-3 py-1.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
              <span className="size-2 rounded-full bg-emerald-500 animate-ping" />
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
              </Card>
            );
          })}
        </div>
        <div className="mt-6 grid gap-6 xl:grid-cols-2">
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-extrabold">
                  Doctor verification queue ({data.pendingDoctors.length})
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Provider profiles awaiting credential verification.
                </p>
              </div>
            </div>
            <div className="mt-5 divide-y divide-border">
              {data.pendingDoctors.map((item) => (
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
                      {item.specialty} · {item.practice}
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-100 dark:bg-amber-950/60 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:text-amber-300">
                    Pending review
                  </span>
                  <Button
                    size="sm"
                    disabled={actionLoadingId === item._id}
                    onClick={() => handleVerifyDoctor(item._id, item.name)}
                  >
                    {actionLoadingId === item._id ? "Verifying…" : "Approve profile"}
                  </Button>
                </div>
              ))}
              {!data.pendingDoctors.length && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  ✓ All doctor profiles have been reviewed and verified.
                </p>
              )}
            </div>
          </Card>
          <Card className="p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-extrabold">
                  Review moderation ({data.recentReviews.length})
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Patient reviews submitted for human decision.
                </p>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              {data.recentReviews.map((item) => {
                const doctor = typeof item.doctorId === "string" ? undefined : item.doctorId;
                return (
                <div
                  className="rounded-xl border border-border p-4 bg-muted/40"
                  key={item._id}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold">{doctor?.name || "Doctor"}</h3>
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                      ★ {item.rating}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Author: {item.author} {item.anonymous ? "(Anonymous)" : ""}
                  </p>
                  <p className="mt-2 text-xs italic text-foreground bg-card p-2 rounded-lg border border-border">
                    &ldquo;{item.text}&rdquo;
                  </p>
                  <div className="mt-3 flex gap-2">
                    <Button
                      size="sm"
                      disabled={actionLoadingId === item._id}
                      onClick={() => handleModerateReview(item._id)}
                    >
                      {actionLoadingId === item._id ? "Processing…" : "Approve & Publish"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={actionLoadingId === item._id}
                      onClick={() => handleDeleteReview(item._id)}
                      className="text-destructive hover:bg-red-50 dark:hover:bg-red-950"
                    >
                      <Trash2 className="size-3.5 mr-1" />
                      Dismiss
                    </Button>
                  </div>
                </div>
              );
              })}
              {!data.recentReviews.length && (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  ✓ No reviews currently pending moderation.
                </p>
              )}
            </div>
          </Card>
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Card className="p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <Activity className="size-5 text-primary" />
              <h2 className="font-display text-xl font-extrabold">
                Trust & safety metrics
              </h2>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Verified visit rate", value: "98.2%" },
                { label: "Moderation turnaround", value: "< 2 hours" },
                { label: "Credential accuracy", value: "100%" },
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
          <Card className="border-secondary bg-secondary/60 p-5 sm:p-6">
            <ShieldCheck className="size-5 text-secondary-foreground" />
            <h2 className="mt-3 font-display text-lg font-extrabold text-secondary-foreground">
              Quality-first operations
            </h2>
            <p className="mt-2 text-sm leading-6 text-secondary-foreground/80">
              DocRev uses automated validation signals combined with manual clinician verification to guarantee trust in healthcare reviews.
            </p>
          </Card>
        </div>
      </div>
    </main>
  );
}
