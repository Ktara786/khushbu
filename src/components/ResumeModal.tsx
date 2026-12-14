"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, ExternalLink, FileText, X } from "lucide-react";

/** Opens the resume in an in-page preview with a separate download action. */
export function ResumeModal({ url, label, className = "btn-ghost" }: { url: string; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [open, close]);

  return (
    <>
      <button ref={triggerRef} type="button" onClick={() => setOpen(true)} className={className}>
        {label} <FileText size={16} aria-hidden="true" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
          <div className="absolute inset-0 bg-ink/60 backdrop-blur-sm" onClick={close} aria-hidden="true" />
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="resume-modal-title"
            className="panel relative flex max-h-[92vh] w-full max-w-4xl !flex-col !gap-0 !overflow-hidden !rounded-[1.75rem] !p-0">
            <div className="flex items-center justify-between gap-3 border-b border-white/70 px-5 py-4 dark:border-white/10">
              <div className="min-w-0">
                <p className="eyebrow">Resume</p>
                <h2 id="resume-modal-title" className="truncate text-lg font-semibold">Preview &amp; download</h2>
              </div>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close resume preview"
                className="btn-ghost !min-h-10 !w-10 !px-0">
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <iframe src={url} title="Resume preview" className="min-h-[50vh] w-full flex-1 bg-white" />

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/70 px-5 py-4 dark:border-white/10">
              <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm text-muted transition hover:text-brand">
                Open in a new tab <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a href={url} download className="btn-primary">
                Download Resume <Download size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
