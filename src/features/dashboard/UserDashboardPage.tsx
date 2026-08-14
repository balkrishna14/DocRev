import {
  ArrowRight,
  BookmarkX,
  CalendarDays,
  Clock3,
  MapPin,
  Sparkles,
  Stethoscope,
  Trash2,
} from "lucide-react";
import { Link, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { api, appointmentApi, auth, userApi, type Doctor } from "@/lib/api";
import { useToast } from "@/components/ui/toast";

type Dashboard = {
  user: { firstName: string; initials: string; name: string };
  savedDoctors: Doctor[];
  appointments: {
    _id: string;
    date: string;
    time: string;
    location: string;
    doctorId: Doctor;
  }[];
  activity: { message: string; createdAt?: string }[];
};

export function UserDashboardPage() {
  const [data, setData] = useState<Dashboard>();
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const { success, info, error: toastError } = useToast();

  const loadDashboard = () => {
    if (auth.token) {
      api<Dashboard>("/dashboard")
        .then(setData)
        .catch((e) =>
          setError(e instanceof Error ? e.message : "Unable to load your care space"),
        );
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  if (!auth.token) return <Navigate replace to="/auth/login" />;

  if (!data && !error)
    return (
      <div className="page-shell py-20 text-center text-sm text-muted-foreground animate-pulse">
        Loading your care space…
      </div>
    );

  if (!data)
    return <div className="page-shell py-16 text-sm text-red-700">{error}</div>;

  const handleCancelAppointment = async (id: string, doctorName: string) => {
    if (!window.confirm(`Cancel your appointment with ${doctorName}?`)) return;
    setCancellingId(id);
    try {
      await appointmentApi.cancel(id);
      setData((prev) =>
        prev
          ? {
              ...prev,
              appointments: prev.appointments.filter((a) => a._id !== id),
            }
          : undefined,
      );
      info("Appointment cancelled", `Visit with ${doctorName} has been cancelled.`);
    } catch (e) {
      toastError("Failed to cancel", e instanceof Error ? e.message : "Error cancelling appointment");
    } finally {
      setCancellingId(null);
    }
  };

  const handleUnsaveDoctor = async (slug: string, doctorName: string) => {
    try {
      await userApi.unsaveDoctor(slug);
      setData((prev) =>
        prev
          ? {
              ...prev,
              savedDoctors: prev.savedDoctors.filter((d) => d.slug !== slug),
            }
          : undefined,
      );
      success("Removed", `${doctorName} removed from saved list.`);
    } catch (e) {
      toastError("Failed to remove", e instanceof Error ? e.message : "Error removing doctor");
    }
  };

  return (
    <main className="bg-muted pb-16 sm:pb-24">
      <section className="border-b border-border bg-background">
        <div className="page-shell py-9 sm:py-12">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-primary">Your care space</p>
              <h1 className="mt-2 font-display text-3xl font-extrabold">
                Good morning, {data.user.firstName || data.user.name}.
              </h1>
            </div>
            <span className="grid size-12 place-items-center rounded-2xl bg-secondary font-display font-extrabold text-secondary-foreground text-sm">
              {data.user.initials || "U"}
            </span>
          </div>
        </div>
      </section>
      <div className="page-shell grid gap-6 pt-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-6">
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-xl font-extrabold">
                Upcoming appointments ({data.appointments.length})
              </h2>
              <Button asChild size="sm" variant="outline">
                <Link to="/doctors">
                  <Stethoscope className="size-3.5 mr-1" />
                  Find new doctor
                </Link>
              </Button>
            </div>

            <div className="space-y-3">
              {data.appointments.map((appointment) => (
                <Card className="p-5 sm:p-6" key={appointment._id}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-extrabold">
                        {appointment.doctorId?.name || "Doctor Consultation"}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {appointment.doctorId?.specialty} · {appointment.location}
                      </p>
                    </div>
                    <span className="rounded-full bg-green-100 dark:bg-green-950/60 px-2.5 py-1 text-xs font-extrabold text-green-800 dark:text-green-300">
                      Confirmed
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2 rounded-xl bg-muted p-3">
                    <p className="flex items-center gap-2 font-semibold">
                      <CalendarDays className="size-4 text-primary shrink-0" />
                      {appointment.date}
                    </p>
                    <p className="flex items-center gap-2 font-semibold">
                      <Clock3 className="size-4 text-primary shrink-0" />
                      {appointment.time}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                    {appointment.doctorId?.slug && (
                      <Link
                        className="text-xs font-bold text-primary hover:underline"
                        to={`/doctors/${appointment.doctorId.slug}`}
                      >
                        View doctor profile →
                      </Link>
                    )}
                    <button
                      onClick={() =>
                        handleCancelAppointment(
                          appointment._id,
                          appointment.doctorId?.name || "Doctor",
                        )
                      }
                      disabled={cancellingId === appointment._id}
                      className="inline-flex items-center gap-1 text-xs font-bold text-destructive hover:underline"
                    >
                      <Trash2 className="size-3" />
                      {cancellingId === appointment._id ? "Cancelling…" : "Cancel visit"}
                    </button>
                  </div>
                </Card>
              ))}

              {!data.appointments.length && (
                <Card className="p-8 text-center text-sm text-muted-foreground border-dashed">
                  <p>No upcoming appointments scheduled.</p>
                  <Button asChild className="mt-3" size="sm">
                    <Link to="/doctors">Book your first visit</Link>
                  </Button>
                </Card>
              )}
            </div>
          </section>

          <section>
            <h2 className="mb-3 font-display text-xl font-extrabold">
              Saved doctors ({data.savedDoctors.length})
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {data.savedDoctors.map((doctor) => (
                <Card className="p-5 flex flex-col justify-between" key={doctor._id}>
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-extrabold">{doctor.name}</h3>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {doctor.specialty}
                        </p>
                      </div>
                      <button
                        onClick={() => handleUnsaveDoctor(doctor.slug, doctor.name)}
                        title="Remove from saved"
                        className="text-muted-foreground hover:text-destructive p-1"
                        aria-label={`Remove ${doctor.name} from saved`}
                      >
                        <BookmarkX className="size-4" />
                      </button>
                    </div>
                    <p className="mt-3 text-xs font-bold text-amber-600 dark:text-amber-400">
                      ★ {doctor.rating} ({doctor.reviewCount} reviews)
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                      {doctor.practice} · {doctor.location}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                    <Link
                      className="text-xs font-bold text-primary hover:underline"
                      to={`/doctors/${doctor.slug}`}
                    >
                      View profile
                    </Link>
                    <Link
                      className="text-xs font-bold text-muted-foreground hover:text-foreground"
                      to={`/doctors/${doctor.slug}#book`}
                    >
                      Book visit
                    </Link>
                  </div>
                </Card>
              ))}
              {!data.savedDoctors.length && (
                <Card className="p-8 text-center text-sm text-muted-foreground border-dashed col-span-full">
                  <p>You haven&rsquo;t saved any doctors yet.</p>
                  <Button asChild className="mt-3" size="sm" variant="outline">
                    <Link to="/doctors">Explore doctors</Link>
                  </Button>
                </Card>
              )}
            </div>
          </section>
        </div>
        <aside className="space-y-4">
          <Card className="p-5 bg-gradient-to-br from-card to-secondary/30">
            <Sparkles className="size-5 text-primary" />
            <h2 className="mt-3 font-display text-lg font-extrabold">
              Need personalized guidance?
            </h2>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Describe your concerns in everyday language and our smart triage will navigate you to the best specialist.
            </p>
            <Button asChild className="mt-4 w-full">
              <Link to="/ai-assistant">
                Open AI Health Assistant
                <ArrowRight className="size-4 ml-1" />
              </Link>
            </Button>
          </Card>
          <Card className="p-5">
            <h2 className="font-display text-lg font-extrabold">
              Recent care activity
            </h2>
            <ul className="mt-4 space-y-3">
              {data.activity.map((item, index) => (
                <li className="text-xs text-muted-foreground border-b border-border/50 pb-2.5 last:border-0 last:pb-0" key={index}>
                  <p className="font-medium text-foreground">{item.message}</p>
                </li>
              ))}
              {!data.activity.length && (
                <li className="text-xs text-muted-foreground">No recent activity recorded.</li>
              )}
            </ul>
          </Card>
        </aside>
      </div>
    </main>
  );
}
