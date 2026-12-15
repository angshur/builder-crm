"use client";

import { useState } from "react";

type State = "idle" | "sending" | "done" | "error";

export default function SignupForm() {
  const [state, setState] = useState<State>("idle");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Something went wrong.");
      setState("done");
      setMsg(j.already ? "You were already on the list." : "You're on the list.");
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  async function share() {
    await navigator.clipboard.writeText(window.location.origin);
    setCopied(true);
  }

  if (state === "done") {
    return (
      <div className="done">
        <p className="big">{msg}</p>
        <p>
          While you wait: send one message today that you&apos;ve been putting off. That&apos;s the
          whole idea.
        </p>
        <button type="button" onClick={share}>
          {copied ? "Link copied" : "Copy the link for a builder with unsent drafts"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="form">
      <label>
        Email
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
        />
      </label>
      <label>
        <span>
          What are you building or working on? <span className="opt">(optional)</span>
        </span>
        <input
          name="building"
          maxLength={300}
          placeholder="A side project, a job search, a practice..."
        />
      </label>
      <fieldset>
        <legend>How many people do you mean to reach out to in a typical week?</legend>
        {["0-5", "5-20", "20+"].map((v) => (
          <label key={v} className="pill">
            <input type="radio" name="weekly_reach" value={v} /> {v}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Messages you&apos;ve drafted but never sent?</legend>
        {[
          ["a lot", "Yes, a lot"],
          ["a few", "A few"],
          ["none", "None"],
        ].map(([v, t]) => (
          <label key={v} className="pill">
            <input type="radio" name="unsent" value={v} /> {t}
          </label>
        ))}
      </fieldset>
      <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Joining..." : "Join the waitlist"}
      </button>
      {state === "error" && <p className="err">{msg}</p>}
      <p className="fine">
        Your email is only used to tell you when Builder CRM is ready. No tracking scripts on this
        page.
      </p>
    </form>
  );
}
