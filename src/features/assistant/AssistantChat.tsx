import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Bot, CalendarDays, MapPin, Send, Sparkles, Star } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { doctorResults } from "@/mocks/doctors";
import { assistantSuggestions, initialAssistantMessage, mockAssistantReply } from "@/mocks/aiAssistant";

type Message = { id: string; role: "assistant" | "user"; content: string };

const suggestedDoctors = doctorResults.slice(0, 2);

export function AssistantChat() {
  const [messages, setMessages] = useState<Message[]>([initialAssistantMessage]);
  const [input, setInput] = useState("");

  const sendMessage = (message = input) => {
    const content = message.trim();
    if (!content) return;

    setMessages((current) => [
      ...current,
      { id: `user-${Date.now()}`, role: "user", content },
      { id: `assistant-${Date.now()}`, role: "assistant", content: mockAssistantReply },
    ]);
    setInput("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage();
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-float">
      <header className="flex items-center gap-3 border-b border-border px-5 py-4 sm:px-6">
        <span className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#2563eb,#7c3aed)] text-primary-foreground"><Sparkles aria-hidden="true" className="size-4" /></span>
        <div className="min-w-0 flex-1"><h2 className="font-display text-base font-extrabold">DocRev AI Health Assistant</h2><p className="mt-0.5 flex items-center gap-1.5 text-xs text-subtle-foreground"><span className="size-1.5 rounded-full bg-success" />Ready to help</p></div>
        <Bot aria-hidden="true" className="size-5 text-subtle-foreground" />
      </header>

      <div aria-live="polite" className="min-h-104 space-y-3 bg-[linear-gradient(to_bottom,#ffffff,#f8fbff)] p-5 sm:p-6">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div animate={{ opacity: 1, y: 0 }} className={message.role === "user" ? "ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm leading-6 text-primary-foreground" : "max-w-[92%] rounded-2xl rounded-bl-sm bg-muted px-4 py-3 text-sm leading-6 text-foreground"} initial={{ opacity: 0, y: 6 }} key={message.id} transition={{ duration: 0.2 }}>
              {message.content}
            </motion.div>
          ))}
        </AnimatePresence>

        {messages.length > 1 && (
          <div className="max-w-[96%] rounded-xl border border-border bg-card p-3">
            <p className="text-xs font-extrabold text-muted-foreground">Highly reviewed options near Bengaluru</p>
            <div className="mt-2 space-y-2">
              {suggestedDoctors.map((doctor) => (
                <div className="flex items-center gap-2.5 rounded-lg bg-muted p-2.5" key={doctor.id}>
                  <span className="grid size-8 place-items-center rounded-lg bg-secondary text-[11px] font-extrabold text-secondary-foreground">{doctor.initials}</span>
                  <div className="min-w-0 flex-1"><p className="truncate text-xs font-extrabold">{doctor.name}</p><p className="truncate text-[11px] text-subtle-foreground">{doctor.specialty} · {doctor.distance}</p></div>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-secondary-foreground"><Star aria-hidden="true" className="size-3 fill-current" />{doctor.rating}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-border p-4 sm:p-5">
        {messages.length === 1 && <div className="mb-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">{assistantSuggestions.map((suggestion) => <button className="shrink-0 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:border-primary hover:text-primary" key={suggestion} onClick={() => sendMessage(suggestion)}>{suggestion}</button>)}</div>}
        <form className="flex items-end gap-2 rounded-xl border border-border bg-muted p-2" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="assistant-input">Describe your symptoms</label>
          <textarea className="max-h-28 min-h-9 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm leading-5 outline-none placeholder:text-subtle-foreground" id="assistant-input" onChange={(event) => setInput(event.target.value)} placeholder="Describe what you’re experiencing…" rows={1} value={input} />
          <Button aria-label="Send message" className="size-9 rounded-lg p-0" size="icon" type="submit"><Send aria-hidden="true" className="size-4" /></Button>
        </form>
      </div>
    </div>
  );
}
