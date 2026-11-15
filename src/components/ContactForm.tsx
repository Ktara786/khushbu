"use client";
import { useRef, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import type { Portfolio } from "@/types/portfolio";

type Status = "idle" | "loading" | "success" | "error";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ form }: { form: Portfolio["contact"]["form"] }) {
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverMsg, setServerMsg] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const fd = new FormData(formEl);
    const v = Object.fromEntries(fd.entries()) as Record<string, string>;

    const errs: Record<string, string> = {};
    if (!v.name?.trim()) errs.name = "Enter your name.";
    if (!EMAIL_RE.test(v.email?.trim() ?? "")) errs.email = "Enter a valid email address.";
    if (!v.projectType) errs.projectType = "Choose a project type.";
    if ((v.message?.trim().length ?? 0) < 10) errs.message = "Write at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...v, startedAt: startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setServerMsg(data.error ?? form.errorMessage); setStatus("error"); return; }
      formEl.reset(); setStatus("success");
    } catch {
      setServerMsg(form.errorMessage); setStatus("error");
    }
  }

  const err = (k: string) => errors[k] && <p id={`${k}-err`} className="mt-1 text-xs text-red-700">{errors[k]}</p>;
  const a11y = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `${k}-err` : undefined });

  return (
    <form onSubmit={onSubmit} noValidate className="glass grid gap-4 rounded-[1.75rem] p-5 sm:grid-cols-2 sm:p-7">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium">{form.nameLabel}</label>
        <input id="name" name="name" autoComplete="name" maxLength={100} placeholder={form.namePlaceholder} className="field" {...a11y("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">{form.emailLabel}</label>
        <input id="email" name="email" type="email" autoComplete="email" maxLength={200} placeholder={form.emailPlaceholder} className="field" {...a11y("email")} />
        {err("email")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="projectType" className="mb-1 block text-sm font-medium">{form.projectTypeLabel}</label>
        <select id="projectType" name="projectType" defaultValue="" className="field" {...a11y("projectType")}>
          <option value="" disabled>{form.projectTypePlaceholder}</option>
          {form.projectTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
        {err("projectType")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1 block text-sm font-medium">{form.messageLabel}</label>
        <textarea id="message" name="message" rows={5} maxLength={4000} placeholder={form.messagePlaceholder} className="field min-h-32 py-3" {...a11y("message")} />
        {err("message")}
      </div>
      {/* Honeypot: hidden from people, tempting to bots */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "loading"} className="btn-primary w-full disabled:opacity-70">
          {status === "loading" ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" />{form.loadingLabel}</> : <>{form.submitLabel}<Send size={16} aria-hidden="true" /></>}
        </button>
        <div role="status" aria-live="polite" className="mt-3 min-h-6 text-sm">
          {status === "success" && (
            <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-emerald-800"><CheckCircle2 size={16} aria-hidden="true" />{form.successMessage}</motion.p>
          )}
          {status === "error" && (
            <motion.p initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-red-700"><TriangleAlert size={16} aria-hidden="true" />{serverMsg}</motion.p>
          )}
        </div>
      </div>
    </form>
  );
}
