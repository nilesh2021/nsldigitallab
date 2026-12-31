import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

import YoutubeSubscribeCard from "../../../components/YoutubeSubscribeCard";

type CareerApplyModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  showYoutubeCard?: boolean;
};

export default function CareerApplyModal({
  open,
  onClose,
  title,
  description,
  children,
  showYoutubeCard = true,
}: CareerApplyModalProps) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="career-apply-title"
        aria-describedby={description ? "career-apply-description" : undefined}
        className="relative flex max-h-[min(90vh,720px)] w-full max-w-xl flex-col overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-200"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close application form"
          className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-200 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        >
          <X className="h-5 w-5" strokeWidth={2.5} />
        </button>

        <div className="overflow-y-auto px-6 py-8 sm:px-8">
          <h2 id="career-apply-title" className="pr-12 text-2xl font-semibold text-slate-900">
            {title}
          </h2>
          {description ? (
            <p id="career-apply-description" className="mt-3 text-sm leading-6 text-slate-600">
              {description}
            </p>
          ) : null}
          <div className="mt-4">
            {showYoutubeCard ? (
              <div className="mb-4">
                <YoutubeSubscribeCard
                  compact
                  location="job_page"
                  text="Want to stand out? Watch our free interview prep videos."
                />
              </div>
            ) : null}
            {children}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
