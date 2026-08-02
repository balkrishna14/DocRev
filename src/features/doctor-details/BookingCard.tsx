import { CalendarDays, Check, Clock, Video } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { availableSlots } from "@/mocks/doctorDetails";

export function BookingCard() {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  return (
    <aside className="rounded-2xl border border-border bg-card p-5 shadow-float sm:p-6" id="book">
      <div className="flex items-center gap-2"><CalendarDays aria-hidden="true" className="size-5 text-primary" /><h2 className="font-display text-lg font-extrabold">Book a visit</h2></div>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">Choose a time that works for you. This is a demo booking flow.</p>
      <div className="mt-5 grid grid-cols-2 gap-2">
        {availableSlots.map((slot) => <button className={`rounded-lg border px-3 py-2.5 text-left text-xs font-bold transition-colors ${selectedSlot === slot ? "border-primary bg-secondary text-secondary-foreground" : "border-border hover:border-primary/50"}`} key={slot} onClick={() => setSelectedSlot(slot)}><Clock aria-hidden="true" className="mb-1.5 size-3.5" />{slot}</button>)}
      </div>
      <Button className="mt-5 w-full" disabled={!selectedSlot}>{selectedSlot ? <><Check aria-hidden="true" />Continue with {selectedSlot}</> : "Select a time"}</Button>
      <p className="mt-4 flex items-center gap-2 text-xs text-subtle-foreground"><Video aria-hidden="true" className="size-3.5 text-primary" />In-clinic and video options available</p>
    </aside>
  );
}
