import { useState, type FormEvent } from "react";

type Kind = "starter-pdf" | "plus-waitlist";

const COPY: Record<Kind, { label: string; button: string; done: string }> = {
  "starter-pdf": {
    label: "Optional: leave your email for BTB updates",
    button: "Send",
    done: "Thanks. We have your email.",
  },
  "plus-waitlist": {
    label: "Join the BTB Plus waitlist",
    button: "Join waitlist",
    done: "You're on the list. We'll email you if BTB Plus moves forward.",
  },
};

export function LeadCaptureForm({ kind }: { kind: Kind }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const copy = COPY[kind];

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, email, website }),
      });
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) throw new Error(body.error || "Something went wrong. Please try again.");
      setStatus("done");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "done") {
    return <p className="growth-fine" role="status">{copy.done}</p>;
  }

  return (
    <form onSubmit={submit} className="growth-fine mt-4 flex flex-col gap-2">
      <label className="flex flex-col gap-1">
        <span>{copy.label}</span>
        <span className="flex flex-wrap gap-2">
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className="min-h-10 min-w-0 flex-1 border border-white/20 bg-black/40 px-3 text-white"
          />
          <button type="submit" disabled={status === "sending"} className="growth-action min-h-10">
            {status === "sending" ? "Sending…" : copy.button}
          </button>
        </span>
      </label>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={website}
        onChange={(event) => setWebsite(event.target.value)}
        className="hidden"
      />
      {status === "error" ? <p role="alert" className="text-red-300">{message}</p> : null}
    </form>
  );
}
