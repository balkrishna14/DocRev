import { CalendarDays, Check, CheckCircle2, Clock, Video } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { appointmentApi, type Doctor } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/components/ui/toast";

export function BookingCard({ doctor }: { doctor: Doctor }) {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isBooked, setIsBooked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const { success, error: toastError, info } = useToast();
  const navigate = useNavigate();

  const book = async () => {
    if (!selectedSlot) return;

    if (!user) {
      info("Sign in to book", "Please sign in to schedule an appointment.");
      navigate("/auth/login");
      return;
    }

    setIsSubmitting(true);
    // Parse slot e.g. "Today, 5:30 PM" or "Tomorrow, 10:00 AM"
    const parts = selectedSlot.split(", ");
    const date = parts[0] || "Today";
    const time = parts.slice(1).join(", ") || "5:00 PM";

    try {
      await appointmentApi.create({
        doctorId: doctor.slug,
        date,
        time,
        location: doctor.practice,
      });
      setIsBooked(true);
      success("Appointment booked!", `Your visit with ${doctor.name} on ${selectedSlot} is confirmed.`);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Unable to book visit";
      toastError("Booking failed", msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isBooked) {
    return (
      <aside
        className="rounded-2xl border border-green-200 bg-green-50/80 p-5 shadow-float dark:border-green-900 dark:bg-green-950/40 sm:p-6 text-center"
        id="book"
      >
        <div className="mx-auto grid size-12 place-items-center rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300">
          <CheckCircle2 className="size-6" />
        </div>
        <h2 className="mt-3 font-display text-lg font-extrabold text-green-950 dark:text-green-100">
          Visit Confirmed!
        </h2>
        <p className="mt-1.5 text-xs text-green-800 dark:text-green-300">
          {doctor.name} · {selectedSlot}
        </p>
        <p className="mt-1 text-xs text-green-700 dark:text-green-400">
          Location: {doctor.practice}
        </p>
        <div className="mt-5 space-y-2">
          <Button asChild className="w-full" size="sm">
            <Link to="/dashboard">Go to Care Dashboard</Link>
          </Button>
          <Button
            onClick={() => {
              setIsBooked(false);
              setSelectedSlot(null);
            }}
            variant="ghost"
            size="sm"
            className="w-full text-xs"
          >
            Book another time
          </Button>
        </div>
      </aside>
    );
  }

  return (
    <aside
      className="rounded-2xl border border-border bg-card p-5 shadow-float sm:p-6"
      id="book"
    >
      <div className="flex items-center gap-2">
        <CalendarDays aria-hidden="true" className="size-5 text-primary" />
        <h2 className="font-display text-lg font-extrabold">Book a visit</h2>
      </div>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        Choose an available time slot with {doctor.name}.
      </p>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {doctor.slots.map((slot) => (
          <button
            className={`rounded-lg border px-3 py-2.5 text-left text-xs font-bold transition-colors ${selectedSlot === slot ? "border-primary bg-secondary text-secondary-foreground" : "border-border hover:border-primary/50"}`}
            key={slot}
            onClick={() => setSelectedSlot(slot)}
          >
            <Clock aria-hidden="true" className="mb-1.5 size-3.5" />
            {slot}
          </button>
        ))}
      </div>
      {!doctor.slots.length && (
        <p className="mt-3 text-xs text-muted-foreground">No appointment times are currently available.</p>
      )}
      <Button
        className="mt-5 w-full"
        disabled={!selectedSlot || isSubmitting}
        onClick={book}
      >
        {isSubmitting ? (
          "Scheduling visit…"
        ) : selectedSlot ? (
          <>
            <Check aria-hidden="true" className="mr-1.5 size-4" />
            Book {selectedSlot}
          </>
        ) : (
          "Select a time slot"
        )}
      </Button>
      <p className="mt-4 flex items-center gap-2 text-xs text-subtle-foreground">
        <Video aria-hidden="true" className="size-3.5 text-primary" />
        In-clinic and video consultations available
      </p>
    </aside>
  );
}
