import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  Building2,
  ChevronRight,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { BookingCard } from "@/features/doctor-details/BookingCard";
import { doctorApi, userApi, type Doctor, type Review } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/toast";

export function DoctorDetailsPage() {
  const { doctorId } = useParams();
  const [doctor, setDoctor] = useState<Doctor>();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isSaved, setIsSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const { user } = useAuth();
  const { success, info, error: toastError } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (doctorId) {
      setLoading(true);
      doctorApi
        .get(doctorId)
        .then((doc) => {
          setDoctor(doc);
          if (user) {
            userApi.savedDoctors().then((savedList) => {
              setIsSaved(savedList.some((d) => d._id === doc._id));
            }).catch(() => undefined);
          }
        })
        .catch(() => setDoctor(undefined))
        .finally(() => setLoading(false));

      doctorApi
        .reviews(doctorId)
        .then(setReviews)
        .catch(() => setReviews([]));
    }
  }, [doctorId, user]);

  const handleToggleSave = async () => {
    if (!user) {
      info("Sign in required", "Please sign in to save doctors.");
      navigate("/auth/login");
      return;
    }
    if (!doctor) return;
    setSaving(true);
    try {
      if (isSaved) {
        await userApi.unsaveDoctor(doctor.slug);
        setIsSaved(false);
        info("Doctor removed", `${doctor.name} removed from saved list.`);
      } else {
        await userApi.saveDoctor(doctor.slug);
        setIsSaved(true);
        success("Doctor saved!", `${doctor.name} added to your care dashboard.`);
      }
    } catch (e) {
      toastError("Action failed", e instanceof Error ? e.message : "Unable to save");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <div className="page-shell py-20 text-center text-sm text-muted-foreground animate-pulse">
        Loading doctor profile…
      </div>
    );

  if (!doctor) return <Navigate replace to="/doctors" />;
  const isViolet = doctor.color === "violet";

  return (
    <main className="bg-muted pb-16 sm:pb-24">
      <div className="border-b border-border bg-background">
        <div className="page-shell py-4">
          <Link
            className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors"
            to="/doctors"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to doctors
          </Link>
        </div>
      </div>
      <section className="border-b border-border bg-background">
        <div className="page-shell py-8 sm:py-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-4 sm:gap-5">
              <span
                className={`grid size-16 shrink-0 place-items-center rounded-2xl font-display text-xl font-extrabold sm:size-20 ${isViolet ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`}
              >
                {doctor.initials}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h1 className="font-display text-2xl font-extrabold tracking-[-0.035em] sm:text-3xl">
                    {doctor.name}
                  </h1>
                  {doctor.verified && (
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-success">
                      <BadgeCheck aria-hidden="true" className="size-4" />
                      Verified profile
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                  {doctor.specialty} · {doctor.experience}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-1 font-extrabold">
                    <Star
                      aria-hidden="true"
                      className="size-4 fill-amber-400 text-amber-400"
                    />
                    {doctor.rating}
                  </span>
                  <Link
                    className="font-bold text-primary hover:underline"
                    to={`/doctors/${doctor.slug}/reviews`}
                  >
                    {doctor.reviewCount} verified reviews
                  </Link>
                  <span className="text-subtle-foreground">
                    {doctor.languages.join(" · ")}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 sm:self-center">
              <Button
                onClick={handleToggleSave}
                disabled={saving}
                variant={isSaved ? "default" : "outline"}
                size="sm"
                className="gap-1.5"
              >
                <Bookmark className={`size-4 ${isSaved ? "fill-current" : ""}`} />
                {isSaved ? "Saved" : "Save doctor"}
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link to={`/doctors/${doctor.slug}/reviews?write=true`}>Write a review</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="page-shell grid gap-7 pt-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="space-y-5">
          <nav
            aria-label="Doctor profile sections"
            className="flex gap-5 overflow-x-auto border-b border-border text-sm font-bold text-muted-foreground"
          >
            <a
              className="border-b-2 border-primary px-1 pb-3 text-primary"
              href="#about"
            >
              Overview
            </a>
            <a className="px-1 pb-3 hover:text-foreground" href="#reviews">
              Reviews
            </a>
            <a className="px-1 pb-3 hover:text-foreground" href="#practice">
              Practice
            </a>
          </nav>
          <section
            className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6"
            id="about"
          >
            <h2 className="font-display text-xl font-extrabold">
              About {doctor.name}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {doctor.bio}
            </p>
            <h3 className="mt-6 font-display text-base font-extrabold">
              Areas of care
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {doctor.expertise.map((item) => (
                <span
                  className="rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-secondary-foreground"
                  key={item}
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
          <section
            className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6"
            id="practice"
          >
            <div className="flex items-center gap-2">
              <Building2 aria-hidden="true" className="size-5 text-primary" />
              <h2 className="font-display text-xl font-extrabold">
                Practice information
              </h2>
            </div>
            <h3 className="mt-5 text-sm font-extrabold">{doctor.practice}</h3>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4 text-primary" />
              {doctor.location} · {doctor.distance}
            </p>
            <div className="mt-6 border-t border-border pt-5">
              <h3 className="flex items-center gap-2 text-sm font-extrabold">
                <GraduationCap
                  aria-hidden="true"
                  className="size-4 text-primary"
                />
                Education and training
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {doctor.education.map((item) => (
                  <li className="flex gap-2" key={item}>
                    <ChevronRight
                      aria-hidden="true"
                      className="mt-0.5 size-3.5 shrink-0 text-primary"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
          <section
            className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6"
            id="reviews"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-extrabold">
                  Patient reviews
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {doctor.reviewSummary}
                </p>
              </div>
              <Button asChild size="sm" variant="outline">
                <Link to={`/doctors/${doctor.slug}/reviews`}>
                  See all reviews
                </Link>
              </Button>
            </div>
            <div className="mt-6 space-y-5">
              {reviews.slice(0, 2).map((review) => (
                <article
                  className="border-b border-border pb-5 last:border-0 last:pb-0"
                  key={review._id}
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-9 place-items-center rounded-lg bg-secondary text-xs font-extrabold text-secondary-foreground">
                      {review.initials}
                    </span>
                    <div>
                      <h3 className="text-sm font-extrabold">
                        {review.author}
                      </h3>
                      <p className="text-xs text-subtle-foreground">
                        <span className="text-primary">
                          {"★".repeat(review.rating)}
                        </span>
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    “{review.text}”
                  </p>
                </article>
              ))}
            </div>
          </section>
        </div>
        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <BookingCard doctor={doctor} />
          {doctor.verified && <section className="rounded-2xl border border-[#bfdbfe] bg-secondary p-5">
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-secondary-foreground">
              <ShieldCheck aria-hidden="true" className="size-4" />
              Verified profile
            </h2>
            <p className="mt-2 text-xs leading-5 text-[#365baf]">
              Credentials and practice details have been checked before
              publication.
            </p>
          </section>}
        </div>
      </div>
    </main>
  );
}
