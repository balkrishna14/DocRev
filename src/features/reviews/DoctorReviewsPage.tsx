import { ArrowLeft, MessageSquarePlus, ShieldCheck, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { doctorApi, type Doctor, type Review } from "@/lib/api";
import { ReviewCard } from "@/features/reviews/ReviewCard";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/toast";

export function DoctorReviewsPage() {
  const { doctorId } = useParams();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { success, error: toastError, info } = useToast();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState<Doctor>();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [minimumRating, setMinimumRating] = useState(0);
  const [writing, setWriting] = useState(searchParams.get("write") === "true");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const load = () => {
    if (!doctorId) return;
    setLoading(true);
    setError("");
    doctorApi
      .get(doctorId)
      .then(setDoctor)
      .catch(() => setDoctor(undefined));
    doctorApi
      .reviews(doctorId)
      .then(setReviews)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, [doctorId]);

  const shown = useMemo(
    () => reviews.filter((review) => review.rating >= minimumRating),
    [reviews, minimumRating],
  );

  if (loading)
    return (
      <div className="page-shell py-20 text-center text-sm text-muted-foreground animate-pulse">
        Loading patient reviews…
      </div>
    );

  if (!doctor) return <Navigate replace to="/doctors" />;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) {
      info("Sign in required", "Please sign in to share a verified patient review.");
      navigate("/auth/login");
      return;
    }

    const form = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setError("");

    try {
      await doctorApi.createReview(doctor.slug, {
        rating: Number(form.get("rating")),
        title: form.get("title"),
        text: form.get("text"),
        anonymous: form.get("anonymous") === "on",
      });
      setWriting(false);
      success("Review submitted!", "Thank you for helping others make informed care decisions.");
      load();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Unable to submit review";
      setError(msg);
      toastError("Review submission failed", msg);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <main className="bg-muted pb-16 sm:pb-24">
      <div className="border-b border-border bg-background">
        <div className="page-shell py-4">
          <Link
            className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground hover:text-foreground"
            to={`/doctors/${doctor.slug}`}
          >
            <ArrowLeft className="size-4" />
            Back to profile
          </Link>
        </div>
      </div>
      <section className="border-b border-border bg-background">
        <div className="page-shell py-9 sm:py-12">
          <p className="text-sm font-bold text-primary">Patient experiences</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">
            Reviews for {doctor.name}
          </h1>
        </div>
      </section>
      <div className="page-shell grid gap-7 pt-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-5">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
            <div className="flex items-center gap-5">
              <div className="text-center">
                <p className="font-display text-5xl font-extrabold">
                  {doctor.rating}
                </p>
                <p className="text-lg tracking-widest text-primary">★★★★★</p>
                <p className="text-xs text-subtle-foreground">
                  Based on {doctor.reviewCount} reviews
                </p>
              </div>
              <p className="text-sm text-muted-foreground">
                Reviews are shared by patients to help others make informed
                choices.
              </p>
            </div>
          </section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">
                {shown.length} review{shown.length === 1 ? "" : "s"}
              </strong>{" "}
              shown
            </p>
            <div className="flex gap-2">
              {[0, 5, 4].map((r) => (
                <button
                  className={`rounded-full border px-3 py-1.5 text-xs font-bold ${minimumRating === r ? "border-primary bg-secondary text-secondary-foreground" : "border-border bg-card text-muted-foreground"}`}
                  key={r}
                  onClick={() => setMinimumRating(r)}
                >
                  {r === 0 ? "All" : `${r}★ & up`}
                </button>
              ))}
            </div>
          </div>
          {error && (
            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}
          {shown.map((review) => (
            <ReviewCard key={review._id} review={review} />
          ))}
          {!error && !shown.length && (
            <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
              No reviews match this filter yet.
            </div>
          )}
        </div>
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <section className="rounded-2xl border border-border bg-card p-5 shadow-card">
            <MessageSquarePlus className="size-5 text-primary" />
            <h2 className="mt-3 font-display text-lg font-extrabold">
              Share your experience
            </h2>
            {writing ? (
              <form className="mt-4 space-y-3" onSubmit={submit}>
                <input
                  className="w-full rounded-lg border border-border p-2 text-sm"
                  name="title"
                  placeholder="Review title"
                  required
                />
                <select
                  className="w-full rounded-lg border border-border p-2 text-sm"
                  defaultValue="5"
                  name="rating"
                >
                  {[5, 4, 3, 2, 1].map((n) => (
                    <option key={n} value={n}>
                      {n} stars
                    </option>
                  ))}
                </select>
                <textarea
                  className="w-full rounded-lg border border-border p-2 text-sm"
                  name="text"
                  placeholder="Describe your experience"
                  required
                  rows={4}
                />
                <label className="flex gap-2 text-xs text-muted-foreground">
                  <input name="anonymous" type="checkbox" />
                  Post anonymously
                </label>
                <Button className="w-full" type="submit">
                  Submit review
                </Button>
              </form>
            ) : (
              <>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Help other patients make more informed choices.
                </p>
                <Button
                  className="mt-5 w-full"
                  onClick={() => setWriting(true)}
                >
                  Write a review
                </Button>
              </>
            )}
          </section>
          <section className="rounded-2xl border border-[#bfdbfe] bg-secondary p-5">
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-secondary-foreground">
              <ShieldCheck className="size-4" />
              How reviews work
            </h2>
            <p className="mt-2 text-xs leading-5 text-[#365baf]">
              Your review is visible to other patients after it is submitted.
            </p>
          </section>
        </aside>
      </div>
    </main>
  );
}
