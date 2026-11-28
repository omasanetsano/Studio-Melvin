"use client";

import { useState } from "react";
import { booking, programme, site, whatsappLink, formatNaira } from "@/content/site";

// Enquiries are delivered to Melvin's WhatsApp: on submit the visitor's WhatsApp opens
// with the enquiry written out, ready to send. Email is offered as an alternative.
const topics = [
  { id: "core", label: `Core Photography Programme (${formatNaira(programme.packages[0].price)})`, programme: true },
  { id: "video", label: `Video Specialist Programme (${formatNaira(programme.packages[1].price)})`, programme: true },
  { id: "booking", label: "Photography booking" },
  { id: "commercial", label: "Commercial project" },
  { id: "collaboration", label: "Brand collaboration or creative partnership" },
  { id: "studio", label: "MANHATTAN studio hire" },
] as const;

type TopicId = (typeof topics)[number]["id"];

export function EnquiryForm({ initialTopic }: { initialTopic?: string }) {
  const [topic, setTopic] = useState<TopicId>((topics.find((t) => t.id === initialTopic)?.id ?? "booking") as TopicId);
  const [sent, setSent] = useState<{ wa: string; mail: string } | null>(null);
  const isProgramme = topic === "core" || topic === "video";

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const t = topics.find((x) => x.id === topic)!;
    const lines = [
      `Hello Studio Melvin, I'd like to enquire about: ${t.label}.`,
      "",
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      `Phone/WhatsApp: ${f.get("phone")}`,
      ...(isProgramme ? [`Preferred format: ${f.get("format")}`] : []),
      ...(f.get("message") ? ["", String(f.get("message"))] : []),
    ];
    const text = lines.join("\n");
    const wa = whatsappLink(text);
    const mail = `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${t.label}`)}&body=${encodeURIComponent(text)}`;
    setSent({ wa, mail });
    window.open(wa, "_blank", "noopener");
  }

  if (sent) {
    return (
      <div className="enquiry-done" role="status">
        <h3>Your WhatsApp message is ready.</h3>
        <p>WhatsApp has opened with your enquiry written out. Press send there and it goes straight to Studio Melvin.</p>
        <p>If WhatsApp didn&apos;t open, <a href={sent.wa} target="_blank" rel="noreferrer">open it here</a> or <a href={sent.mail}>send it by email instead</a>.</p>
        <button className="text-button" onClick={() => setSent(null)}>Start another enquiry</button>
      </div>
    );
  }

  return (
    <form className="enquiry" onSubmit={submit}>
      <label className="field full">
        <span>I&apos;m enquiring about</span>
        <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value as TopicId)}>
          {topics.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
        </select>
      </label>
      {(topic === "booking" || topic === "studio") && (
        <p className="enquiry-hint full">
          You can also book online straight away:{" "}
          <a href={topic === "studio" ? booking.studio : booking.session} target="_blank" rel="noreferrer">{topic === "studio" ? "book MANHATTAN studio" : "book a session"}</a>.
        </p>
      )}
      <label className="field"><span>Full name</span><input name="name" required autoComplete="name" /></label>
      <label className="field"><span>Email address</span><input name="email" type="email" required autoComplete="email" /></label>
      <label className="field"><span>Phone / WhatsApp</span><input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
      {isProgramme && (
        <fieldset className="field formats">
          <legend>Preferred format</legend>
          {programme.formats.map((fm, i) => (
            <label key={fm} className="chip"><input type="radio" name="format" value={fm} defaultChecked={i === 0} />{fm}</label>
          ))}
        </fieldset>
      )}
      <label className="field full"><span>Message <i>(optional)</i></span><textarea name="message" rows={4} /></label>
      <div className="enquiry-actions full">
        <button type="submit" className="button">Send via WhatsApp</button>
        <p>Opens WhatsApp with your enquiry ready to send to {site.whatsappDisplay}.</p>
      </div>
    </form>
  );
}
