import { BadgeCheck, ThumbsUp } from "lucide-react";
import type { Review } from "@/lib/api";
export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="rounded-2xl border border-border bg-card p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-secondary text-xs font-extrabold text-secondary-foreground">
            {review.initials}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-extrabold">{review.author}</h2>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-success">
                <BadgeCheck className="size-3.5" />
                Patient review
              </span>
            </div>
            <p className="mt-0.5 text-xs text-subtle-foreground">
              {review.visitType}
            </p>
          </div>
        </div>
        <span className="text-sm tracking-wide text-primary">
          {"★".repeat(review.rating)}
          <span className="text-border">{"★".repeat(5 - review.rating)}</span>
        </span>
      </div>
      <h3 className="mt-5 font-display text-base font-extrabold">
        {review.title}
      </h3>
      <p className="mt-2 text-sm leading-7 text-muted-foreground">
        {review.text}
      </p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        {review.tags?.length ? (
          <div className="flex flex-wrap gap-2">
            {review.tags.map((tag) => (
              <span
                className="rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold text-muted-foreground"
                key={tag}
              >
                {tag}
              </span>
            ))}
          </div>
        ) : (
          <span />
        )}
        <button className="inline-flex items-center gap-1.5 text-xs font-bold text-subtle-foreground hover:text-primary">
          <ThumbsUp className="size-3.5" />
          Helpful
        </button>
      </div>
    </article>
  );
}
