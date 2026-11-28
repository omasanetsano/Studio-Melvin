"use client";

import { useState } from "react";
import { booking, programme, formatNaira } from "@/content/site";

// Enquiries are emailed to Studio Melvin, and the enquirer receives a confirmation
// email (with payment details for bookings and programmes). See app/api/enquiry.
const topics = [
  { id: "core", label: `Core Photography Programme (${formatNaira(programme.packages[0].price)})` },
  { id: "video", label: `Video Specialist Programme (${formatNaira(programme.packages[1].price)})` },
  { id: "booking", label: "Photography booking" },
  { id: "commercial", label: "Commercial project" },
  { id: "collaboration", label: "Brand collaboration or creative partnership" },
  { id: "studio", label: "MANHATTAN studio hire" },
] as const;

type TopicId = (typeof topics)[number]["id"];

export function EnquiryForm({ initialTopic }: { initialTopic?: string }) {
  const [topic, setTopic] = useState<TopicId>((topics.find((t) => t.id === initialTopic)?.id ?? "booking") as TopicId);
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState("");
  const isProgramme = topic === "core" || topic === "video";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setState("sending");
    const form = e.currentTarget;
    const body = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...body, topic }) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setSentTo(String(body.email));
      setState("sent");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div className="enquiry-done" role="status">
        <h3>Thank you, your enquiry is in.</h3>
        <p>We&apos;ve sent a confirmation to <strong>{sentTo}</strong>{isProgramme || topic === "booking" || topic === "studio" ? " with the details to secure your slot" : ""}. Studio Melvin will be in touch shortly.</p>
        <p>Can&apos;t see it? Check your spam or promotions folder.</p>
        <button className="text-button" onClick={() => setState("idle")}>Send another enquiry</button>
      </div>
    );
  }

  return (
    <form className="enquiry" onSubmit={submit}>
      <label className="field full">
        <span>I&apos;m enquiring about</span>
        <select name="topicSelect" value={topic} onChange={(e) => setTopic(e.target.value as TopicId)}>
          {topics.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </label>
      {(topic === "booking" || topic === "studio") && (
        <p className="enquiry-hint full">
          Prefer to pick a date yourself?{" "}
          <a href={topic === "studio" ? booking.studio : booking.session} target="_blank" rel="noreferrer">{topic === "studio" ? "Book MANHATTAN studio online" : "Book a session online"}</a>.
        </p>
      )}
      <label className="field"><span>Full name</span><input name="name" required autoComplete="name" /></label>
      <label className="field"><span>Email address</span><input name="email" type="email" required autoComplete="email" /></label>
      <label className="field"><span>Phone number</span><input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
      {isProgramme && (
        <fieldset className="field formats">
          <legend>Preferred format</legend>
          {programme.formats.map((fm, i) => (
            <label key={fm} className="chip"><input type="radio" name="format" value={fm} defaultChecked={i === 0} />{fm}</label>
          ))}
        </fieldset>
      )}
      <label className="field full"><span>Message <i>(optional)</i></span><textarea name="message" rows={4} /></label>
      {/* Honeypot for bots: hidden from people and screen readers */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hp" />
      <div className="enquiry-actions full">
        <button type="submit" className="button" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"}</button>
        <p>You&apos;ll receive a confirmation email straight away.</p>
      </div>
      {error && <p className="enquiry-error full" role="alert">{error}</p>}
    </form>
  );
}
