"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, Loader2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { gmailComposeUrl, mailtoUrl, meetingTypes, site, type MeetingTypeId } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";
type TypeChoice = MeetingTypeId | "general";

const choices: { id: TypeChoice; title: string; duration: string }[] = [
  ...meetingTypes.map((m) => ({ id: m.id, title: m.title, duration: m.duration })),
  { id: "general", title: "Just a message", duration: "No call" },
];

export function BookingForm({ defaultType = "project-call" }: { defaultType?: TypeChoice }) {
  const [type, setType] = useState<TypeChoice>(defaultType);
  const [form, setForm] = useState({ name: "", email: "", date: "", time: "", message: "", company: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [timezone, setTimezone] = useState("");
  const [minDate, setMinDate] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    const d = new Date();
    setMinDate(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  }, []);

  const meeting = meetingTypes.find((m) => m.id === type);
  const isMeeting = Boolean(meeting);

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (fieldErrors[key]) setFieldErrors(({ [key]: _, ...rest }) => rest);
  };

  // Pre-filled draft for the email fallbacks.
  const subject = meeting ? `Meeting request: ${meeting.title} (${meeting.duration})` : "Hello from your portfolio";
  const draftBody = [
    `Hi Raisa,`,
    ``,
    form.message || (meeting ? `I'd like to book a ${meeting.title} (${meeting.duration}).` : ""),
    ``,
    isMeeting ? `Preferred time: ${[form.date, form.time].filter(Boolean).join(" at ") || "—"} (${timezone || "my timezone"})` : "",
    ``,
    form.name ? `— ${form.name}${form.email ? ` (${form.email})` : ""}` : "",
  ]
    .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
    .join("\n");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");
    setFieldErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, meetingType: type, timezone }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        return;
      }
      if (data.errors) setFieldErrors(data.errors);
      setErrorMsg(data.message || "Something went wrong.");
      setStatus("error");
    } catch {
      setErrorMsg("Network error — your message couldn't be sent.");
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  if (status === "success") {
    return (
      <div className="flex min-h-[420px] animate-fade-in flex-col items-start justify-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-primary text-white">
          <Check size={26} />
        </span>
        <h3 className="mt-8 font-display text-3xl leading-tight text-paper sm:text-4xl">
          Thank you, {form.name.split(" ")[0] || "friend"}.
        </h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-white/60">
          Your {meeting ? `${meeting.title.toLowerCase()} request` : "message"} is in my inbox. I&apos;ll reply to{" "}
          <span className="text-paper">{form.email}</span> as soon as I can — usually within a day or two.
        </p>
        <button
          onClick={() => {
            setForm({ name: "", email: "", date: "", time: "", message: "", company: "" });
            setStatus("idle");
          }}
          className="mt-8 text-sm text-white/60 underline underline-offset-4 hover:text-white"
        >
          Send another message
        </button>
      </div>
    );
  }

  const fieldError = (key: string) =>
    fieldErrors[key] ? <p className="mt-2 text-xs text-[#fca5a5]">{fieldErrors[key]}</p> : null;

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-8">
      {/* Meeting type */}
      <fieldset>
        <legend className="eyebrow text-white/50">What would you like?</legend>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {choices.map((c) => (
            <button
              type="button"
              key={c.id}
              onClick={() => setType(c.id)}
              aria-pressed={type === c.id}
              className={cn(
                "rounded-xl border px-4 py-3 text-left transition-all",
                type === c.id
                  ? "border-primary bg-primary text-white"
                  : "border-white/15 text-white/70 hover:border-white/40 hover:text-white"
              )}
            >
              <span className="block text-sm font-medium">{c.title}</span>
              <span className={cn("block text-xs", type === c.id ? "text-white/80" : "text-white/40")}>{c.duration}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow text-white/50">Your name</span>
          <input className="field" required value={form.name} onChange={update("name")} placeholder="Jane Doe" autoComplete="name" />
          {fieldError("name")}
        </label>
        <label className="block">
          <span className="eyebrow text-white/50">Email</span>
          <input
            className="field"
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            placeholder="jane@company.com"
            autoComplete="email"
          />
          {fieldError("email")}
        </label>
      </div>

      {isMeeting && (
        <div className="grid animate-fade-in gap-8 sm:grid-cols-2">
          <label className="block">
            <span className="eyebrow text-white/50">Preferred date</span>
            <input className="field" type="date" min={minDate} value={form.date} onChange={update("date")} />
            {fieldError("date")}
          </label>
          <label className="block">
            <span className="eyebrow text-white/50">Preferred time {timezone && <span className="normal-case tracking-normal">· {timezone}</span>}</span>
            <input className="field" type="time" value={form.time} onChange={update("time")} />
          </label>
        </div>
      )}

      <label className="block">
        <span className="eyebrow text-white/50">{isMeeting ? "What should we talk about?" : "Message"}</span>
        <textarea
          className="field min-h-[120px] resize-y"
          required
          value={form.message}
          onChange={update("message")}
          placeholder={isMeeting ? "A bit about the project, role or question…" : "Say hello…"}
        />
        {fieldError("message")}
      </label>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        value={form.company}
        onChange={update("company")}
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        name="company"
      />

      {status === "error" && (
        <div role="alert" className="animate-fade-in rounded-2xl border border-[#fca5a5]/30 bg-[#fca5a5]/10 p-5">
          <p className="text-sm text-paper">
            {errorMsg}{" "}
            {!Object.keys(fieldErrors).length && "No problem — you can send it straight from your own email instead:"}
          </p>
          {!Object.keys(fieldErrors).length && (
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={gmailComposeUrl(subject, draftBody)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink hover:bg-white"
              >
                <Mail size={15} /> Send with Gmail
              </a>
              <a
                href={mailtoUrl(subject, draftBody)}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm text-paper hover:border-white/60"
              >
                Open my mail app
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm text-paper hover:border-white/60"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Copied!" : "Copy email address"}
              </button>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-white/40">Your message goes straight to my inbox.</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              {isMeeting ? "Request meeting" : "Send message"}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
