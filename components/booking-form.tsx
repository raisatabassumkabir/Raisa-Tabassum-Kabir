"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy, Loader2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { gmailComposeUrl, mailtoUrl, meetingTypes, site, type MeetingTypeId } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";
type TypeChoice = MeetingTypeId | "general";
type Form = { name: string; email: string; date: string; time: string; message: string; company: string };
type Field = "name" | "email" | "date" | "message";

const EMPTY: Form = { name: "", email: "", date: "", time: "", message: "", company: "" };
const DRAFT_KEY = "rtk-booking-draft";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_MESSAGE = 10;

const choices: { id: TypeChoice; title: string; duration: string; description: string }[] = [
  ...meetingTypes.map((m) => ({ id: m.id, title: m.title, duration: m.duration, description: m.description })),
  { id: "general", title: "Message", duration: "No call", description: "Just send a note. I'll reply by email." },
];

function validate(form: Form): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(form.email.trim())) errors.email = "Please enter a valid email address, like jane@company.com.";
  if (form.message.trim().length < MIN_MESSAGE)
    errors.message = `Please write at least ${MIN_MESSAGE} characters so I know what to prepare.`;
  return errors;
}

export function BookingForm({ defaultType = "project-call" }: { defaultType?: TypeChoice }) {
  const [type, setType] = useState<TypeChoice>(defaultType);
  const [form, setForm] = useState<Form>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<Field, string>>>({});
  const [timezone, setTimezone] = useState("");
  const [minDate, setMinDate] = useState("");
  const [copied, setCopied] = useState(false);
  const successRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Restore an unfinished draft (e.g. after switching apps on a phone).
  useEffect(() => {
    setTimezone(Intl.DateTimeFormat().resolvedOptions().timeZone);
    const d = new Date();
    setMinDate(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
    try {
      const saved = sessionStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { form?: Partial<Form>; type?: TypeChoice };
        if (parsed.form) setForm({ ...EMPTY, ...parsed.form, company: "" });
        if (parsed.type && choices.some((c) => c.id === parsed.type)) setType(parsed.type);
      }
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    if (status === "success") return;
    try {
      const { company: _company, ...rest } = form;
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ form: rest, type }));
    } catch {
      /* storage unavailable */
    }
  }, [form, type, status]);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const selected = choices.find((c) => c.id === type)!;
  const meeting = meetingTypes.find((m) => m.id === type);
  const isMeeting = Boolean(meeting);

  const update = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (key in fieldErrors) setFieldErrors(({ [key as Field]: _removed, ...rest }) => rest);
  };

  const checkField = (key: Field) => () => {
    const message = validate(form)[key];
    if (message) setFieldErrors((prev) => ({ ...prev, [key]: message }));
  };

  // Pre-filled draft for the email fallbacks.
  const subject = meeting ? `Call request: ${meeting.title} (${meeting.duration})` : "Hello from your portfolio";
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

  function focusFirstInvalid(errors: Partial<Record<Field, string>>) {
    const first = (["name", "email", "date", "message"] as Field[]).find((k) => errors[k]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const clientErrors = validate(form);
    if (Object.keys(clientErrors).length) {
      setFieldErrors(clientErrors);
      setErrorMsg("Please fix the fields marked below.");
      setStatus("error");
      focusFirstInvalid(clientErrors);
      return;
    }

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
        try {
          sessionStorage.removeItem(DRAFT_KEY);
        } catch {
          /* storage unavailable */
        }
        setStatus("success");
        return;
      }
      if (data.errors) {
        setFieldErrors(data.errors);
        focusFirstInvalid(data.errors);
      }
      setErrorMsg(data.message || "Something went wrong.");
      setStatus("error");
    } catch {
      setErrorMsg("Network error. Your message couldn't be sent.");
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex min-h-[420px] animate-fade-in flex-col items-start justify-center">
        <span aria-hidden className="grid h-14 w-14 place-items-center rounded-full bg-sage-light text-forest">
          <Check size={26} />
        </span>
        <h3 ref={successRef} tabIndex={-1} className="mt-8 font-display text-3xl leading-tight text-paper outline-none sm:text-4xl">
          Thank you, {form.name.split(" ")[0] || "friend"}.
        </h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed text-paper/80">
          Your {meeting ? `${meeting.title.toLowerCase()} request` : "message"} is in my inbox. I&apos;ll reply to{" "}
          <span className="text-paper">{form.email}</span> as soon as I can, usually within a day or two.
        </p>
        <button
          onClick={() => {
            setForm(EMPTY);
            setStatus("idle");
          }}
          className="mt-8 inline-flex min-h-11 items-center text-sm text-paper/80 underline underline-offset-4 hover:text-paper"
        >
          Send another message
        </button>
      </div>
    );
  }

  const describedBy = (key: Field, hint?: string) =>
    [fieldErrors[key] ? `${key}-error` : null, hint].filter(Boolean).join(" ") || undefined;

  const fieldError = (key: Field) =>
    fieldErrors[key] ? (
      <p id={`${key}-error`} className="mt-2 text-sm text-[#f6c4b4]">
        {fieldErrors[key]}
      </p>
    ) : null;

  const labelCls = "text-sm font-medium text-paper/85";
  const optionalCls = "font-normal text-paper/65";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative space-y-8">
      <fieldset>
        <legend className={labelCls}>What would you like?</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {choices.map((c) => (
            <button
              type="button"
              key={c.id}
              onClick={() => setType(c.id)}
              aria-pressed={type === c.id}
              className={cn(
                "min-h-11 rounded-xl border px-4 py-3 text-left transition-colors",
                type === c.id
                  ? "border-sage-light bg-sage-light text-forest"
                  : "border-paper/25 text-paper/85 hover:border-paper/55 hover:text-paper"
              )}
            >
              <span className="block text-sm font-medium">{c.title}</span>
              <span className={cn("block text-xs", type === c.id ? "text-forest/80" : "text-paper/70")}>{c.duration}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-paper/75" aria-live="polite">
          <span className="text-paper">{selected.title}:</span> {selected.description}
        </p>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className={labelCls}>Your name</span>
          <input
            className="field"
            name="name"
            required
            value={form.name}
            onChange={update("name")}
            onBlur={checkField("name")}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={describedBy("name")}
            placeholder="Jane Doe"
            autoComplete="name"
          />
          {fieldError("name")}
        </label>
        <label className="block">
          <span className={labelCls}>Email</span>
          <input
            className="field"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            onBlur={checkField("email")}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={describedBy("email")}
            placeholder="jane@company.com"
            autoComplete="email"
          />
          {fieldError("email")}
        </label>
      </div>

      {isMeeting && (
        <div className="grid animate-fade-in gap-8 sm:grid-cols-2">
          <label className="block">
            <span className={labelCls}>
              Preferred date <span className={optionalCls}>(optional)</span>
            </span>
            <input
              className="field"
              name="date"
              type="date"
              min={minDate}
              value={form.date}
              onChange={update("date")}
              aria-invalid={Boolean(fieldErrors.date)}
              aria-describedby={describedBy("date")}
            />
            {fieldError("date")}
          </label>
          <label className="block">
            <span className={labelCls}>
              Preferred time <span className={optionalCls}>(optional{timezone ? `, ${timezone}` : ""})</span>
            </span>
            <input className="field" name="time" type="time" value={form.time} onChange={update("time")} />
          </label>
        </div>
      )}

      <label className="block">
        <span className={labelCls}>{isMeeting ? "What should we talk about?" : "Message"}</span>
        <textarea
          className="field min-h-[120px] resize-y"
          name="message"
          required
          value={form.message}
          onChange={update("message")}
          onBlur={checkField("message")}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={describedBy("message", "message-hint")}
          placeholder={isMeeting ? "A bit about the role, project or question…" : "Say hello…"}
        />
        <p id="message-hint" className="mt-2 text-sm text-paper/70">
          A sentence or two is plenty ({MIN_MESSAGE} characters minimum).
        </p>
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
        <div role="alert" className="animate-fade-in rounded-xl border border-[#f6c4b4]/35 bg-[#f6c4b4]/10 p-5">
          <p className="text-sm text-paper">
            {errorMsg}{" "}
            {!Object.keys(fieldErrors).length && "You can send it straight from your own email instead:"}
          </p>
          {!Object.keys(fieldErrors).length && (
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={gmailComposeUrl(subject, draftBody)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-sage-light px-4 text-sm font-medium text-forest hover:bg-paper"
              >
                <Mail size={15} aria-hidden /> Send with Gmail
              </a>
              <a
                href={mailtoUrl(subject, draftBody)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/30 px-4 text-sm text-paper hover:border-paper/60"
              >
                Open my mail app
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/30 px-4 text-sm text-paper hover:border-paper/60"
              >
                {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}{" "}
                {copied ? "Copied" : "Copy email address"}
              </button>
            </div>
          )}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-sm text-paper/70">Your message goes straight to my inbox.</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-forest transition-colors hover:bg-sage-light disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              {isMeeting ? "Request call" : "Send message"}
              <ArrowRight size={16} aria-hidden className="transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
