import {
  ArrowRight,
  Baby,
  Bone,
  Brain,
  CircleDot,
  Cross,
  Eye,
  Heart,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { doctorApi, reviewApi, type Doctor, type Review } from "@/lib/api";

const specialtyIcons = [Heart, CircleDot, Baby, Brain, Bone, Eye, Cross, Stethoscope];

export function SpecialtyGrid() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  useEffect(() => {
    doctorApi.list().then(setDoctors).catch(() => setDoctors([]));
  }, []);
  const specialties = Object.entries(
    doctors.reduce<Record<string, number>>((counts, doctor) => {
      counts[doctor.specialty] = (counts[doctor.specialty] || 0) + 1;
      return counts;
    }, {}),
  ).slice(0, 8);
  return (
    <section className="bg-muted py-16 sm:py-24" id="specialties">
      <div className="page-shell">
        <SectionHeading
          eyebrow="Popular specialties"
          title="Search by what you need."
          description="Browse trusted patient experiences across every major specialty."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {specialties.map(([name, count], index) => {
            const Icon = specialtyIcons[index % specialtyIcons.length];
            return (
              <Link
                key={name}
                className="group rounded-2xl border border-border bg-card p-4 text-center transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-card sm:p-5"
                to={`/doctors?specialty=${encodeURIComponent(name)}`}
              >
                <span className="mx-auto grid size-11 place-items-center rounded-xl bg-secondary text-secondary-foreground transition-transform group-hover:scale-105">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-3 font-display text-sm font-extrabold">
                  {name}
                </h3>
                <p className="mt-1 text-xs text-subtle-foreground">
                  {count} doctor{count === 1 ? "" : "s"}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FeaturedDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  useEffect(() => {
    Promise.all([doctorApi.list("?sort=rating"), reviewApi.list()])
      .then(([doctorData, reviewData]) => {
        setDoctors(doctorData.slice(0, 4));
        setReviews(reviewData);
      })
      .catch(() => {
        setDoctors([]);
        setReviews([]);
      });
  }, []);
  return (
    <section className="py-16 sm:py-24" id="find-doctors">
      <div className="page-shell">
        <SectionHeading
          eyebrow="Featured doctors"
          title="Highly rated by real patients."
          description="A snapshot of doctors with the most trusted reviews on DocRev this month."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor, index) => {
            const review = reviews.find((item) => {
              const doctorId = typeof item.doctorId === "string" ? item.doctorId : item.doctorId?._id;
              return doctorId === doctor._id;
            });
            return (
            <Card
              key={doctor._id}
              className="p-5 transition-all hover:-translate-y-1 hover:shadow-float flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className={`grid size-12 place-items-center rounded-xl font-display text-sm font-extrabold ${index % 2 === 0 ? "bg-secondary text-secondary-foreground" : "bg-accent text-accent-foreground"}`}
                  >
                    {doctor.initials}
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-sm font-extrabold">
                      {doctor.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {doctor.specialty}
                    </p>
                  </div>
                </div>
                <p className="mt-4 flex items-center gap-1.5 text-sm">
                  <span className="tracking-wider text-primary">★★★★★</span>
                  <strong>{doctor.rating}</strong>
                  <span className="text-subtle-foreground">
                    ({doctor.reviewCount})
                  </span>
                </p>
                <blockquote className="mt-3 border-l-2 border-secondary pl-3 text-sm leading-6 text-muted-foreground line-clamp-3">
                  “{review?.text || doctor.reviewSummary}”
                </blockquote>
              </div>
              <Link
                className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                to={`/doctors/${doctor.slug}`}
              >
                View profile{" "}
                <ArrowRight aria-hidden="true" className="size-3.5" />
              </Link>
            </Card>
            );
          })}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link to="/doctors">
              Browse all doctors <ArrowRight aria-hidden="true" className="ml-1.5 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function PatientStories() {
  const [stories, setStories] = useState<Review[]>([]);
  useEffect(() => {
    reviewApi.list().then((reviews) => setStories(reviews.slice(0, 3))).catch(() => setStories([]));
  }, []);
  return (
    <section className="bg-muted py-16 sm:py-24" id="reviews">
      <div className="page-shell">
        <SectionHeading
          eyebrow="Patient stories"
          title="Real experiences, real trust."
          description="Every review on DocRev is connected to a verified patient visit."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {stories.map((story, index) => {
            const doctor = typeof story.doctorId === "string" ? undefined : story.doctorId;
            return (
            <Card
              key={story._id}
              className="p-6 transition-all hover:-translate-y-1 hover:shadow-float flex flex-col justify-between"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="font-display text-4xl font-extrabold leading-none text-secondary"
                >
                  “
                </span>
                <blockquote className="mt-1 text-sm leading-7 text-foreground">
                  {story.text}
                </blockquote>
              </div>
              <div className="mt-6 flex items-center gap-3">
                <span
                  className={`grid size-10 place-items-center rounded-xl text-xs font-extrabold ${index === 1 ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}`}
                >
                  {story.initials}
                </span>
                <div>
                  <p className="text-sm font-extrabold">{story.author}</p>
                  <p className="mt-0.5 text-xs text-subtle-foreground">
                    Visited a {doctor?.specialty || "doctor"} · {"★".repeat(story.rating)}
                  </p>
                </div>
              </div>
            </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LandingCta() {
  return (
    <section className="py-16 sm:py-24">
      <div className="page-shell">
        <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#1d4ed8,#7c3aed)] px-6 py-14 text-center text-white sm:px-12 sm:py-16 shadow-xl">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(380px_220px_at_82%_0%,rgba(255,255,255,0.22),transparent_70%)]" />
          <Sparkles aria-hidden="true" className="relative mx-auto size-6 text-white/90" />
          <h2 className="relative mx-auto mt-4 max-w-xl font-display text-3xl font-extrabold tracking-[-0.04em] text-balance sm:text-4xl text-white">
            Start making informed healthcare decisions.
          </h2>
          <p className="relative mx-auto mt-3 max-w-lg text-sm leading-6 text-white/90 sm:text-base">
            Join thousands of patients finding trusted doctors through
            meaningful experiences.
          </p>
          <div className="relative mt-8 flex justify-center">
            <Link
              to="/auth/signup"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-extrabold text-blue-900 shadow-lg transition-all hover:bg-slate-50 hover:text-blue-950 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
            >
              Explore DocRev—free <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
