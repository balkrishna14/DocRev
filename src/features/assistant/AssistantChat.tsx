import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Bot, ChevronRight, Loader2, Send, Sparkles, Star } from "lucide-react";
import { useState, type FormEvent, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { assistantSuggestions, initialAssistantMessage } from "@/mocks/aiAssistant";
import { api, type Doctor } from "@/lib/api";

type Message = { id: string; role: "assistant" | "user"; content: string };

export function AssistantChat() {
  const [messages, setMessages] = useState<Message[]>([initialAssistantMessage]);
  const [input, setInput] = useState("");
  const [suggestedDoctors, setSuggestedDoctors] = useState<Doctor[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (message = input) => {
    const content = message.trim();
    if (!content || isLoading) return;

    setMessages((current) => [...current, { id: `user-${Date.now()}`, role: "user", content }]);
    setInput("");
    setIsLoading(true);

    try {
      const result = await api<{ response: string; doctors: Doctor[] }>("/assistant/chat", {
        method: "POST",
        body: JSON.stringify({ message: content }),
      });
      setSuggestedDoctors(result.doctors || []);
      setMessages((current) => [
        ...current,
        { id: `assistant-${Date.now()}`, role: "assistant", content: result.response },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: `assistant-${Date.now()}`,
          role: "assistant",
          content:
            "I’m currently unable to connect to the clinical triage server. Please schedule a consultation directly with a qualified General Physician or visit urgent care.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-float flex flex-col">
      <header className="flex items-center gap-3 border-b border-border px-5 py-4 sm:px-6">
        <span className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,#2563eb,#7c3aed)] text-primary-foreground">
          <Sparkles aria-hidden="true" className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-base font-extrabold">DocRev AI Health Assistant</h2>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-subtle-foreground">
            <span className="size-1.5 rounded-full bg-success" />
            Clinical triage active
          </p>
        </div>
        <Bot aria-hidden="true" className="size-5 text-subtle-foreground" />
      </header>

      <div aria-live="polite" className="min-h-104 flex-1 space-y-4 bg-[linear-gradient(to_bottom,#ffffff,#f8fbff)] p-5 sm:p-6 overflow-y-auto">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className={
                message.role === "user"
                  ? "ml-auto max-w-[88%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm leading-6 text-primary-foreground shadow-sm"
                  : "max-w-[92%] rounded-2xl rounded-bl-sm bg-card border border-border px-4 py-3.5 text-sm leading-6 text-foreground shadow-sm whitespace-pre-line"
              }
              initial={{ opacity: 0, y: 6 }}
              key={message.id}
              transition={{ duration: 0.2 }}
            >
              {message.content}
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 rounded-2xl bg-card border border-border px-4 py-3 text-xs text-muted-foreground w-fit shadow-sm"
          >
            <Loader2 className="size-3.5 animate-spin text-primary" />
            DocRev AI is reviewing clinical taxonomy…
          </motion.div>
        )}

        {suggestedDoctors.length > 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-[96%] rounded-2xl border border-border bg-card p-4 shadow-card"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-extrabold text-foreground">
                Matched Verified Specialists
              </p>
              <Link to="/doctors" className="text-[11px] font-bold text-primary hover:underline">
                View all →
              </Link>
            </div>
            <div className="mt-3 space-y-2">
              {suggestedDoctors.map((doctor) => (
                <Link
                  to={`/doctors/${doctor.slug}`}
                  className="flex items-center gap-3 rounded-xl border border-border bg-muted/60 p-2.5 transition hover:border-primary/50 hover:bg-card hover:shadow-card group"
                  key={doctor._id}
                >
                  <span className="grid size-9 place-items-center rounded-lg bg-secondary text-xs font-extrabold text-secondary-foreground shrink-0">
                    {doctor.initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-extrabold group-hover:text-primary transition-colors">
                      {doctor.name}
                    </p>
                    <p className="truncate text-[11px] text-muted-foreground">
                      {doctor.specialty} · {doctor.practice}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-amber-600 dark:text-amber-400">
                      <Star aria-hidden="true" className="size-3 fill-current" />
                      {doctor.rating}
                    </span>
                    <ChevronRight className="size-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <div className="border-t border-border p-4 sm:p-5 bg-card">
        {messages.length === 1 && (
          <div className="mb-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {assistantSuggestions.map((suggestion) => (
              <button
                className="shrink-0 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-bold text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                key={suggestion}
                onClick={() => sendMessage(suggestion)}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
        <form className="flex items-end gap-2 rounded-xl border border-border bg-muted p-2" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="assistant-input">
            Describe your symptoms
          </label>
          <textarea
            className="max-h-28 min-h-9 flex-1 resize-none bg-transparent px-2 py-1.5 text-sm leading-5 outline-none placeholder:text-subtle-foreground"
            id="assistant-input"
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe symptoms (e.g. persistent cough for 2 weeks or joint pain)…"
            rows={1}
            value={input}
          />
          <Button
            aria-label="Send message"
            className="size-9 rounded-lg p-0 shrink-0"
            disabled={!input.trim() || isLoading}
            size="icon"
            type="submit"
          >
            {isLoading ? <Loader2 className="size-4 animate-spin" /> : <Send aria-hidden="true" className="size-4" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
