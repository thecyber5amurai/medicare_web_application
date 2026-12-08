"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

interface FAQProps {
  question: string;
  answer: ReactNode;
  icon?: ReactNode;
}

export default function FaqItem({ question, answer, icon }: FAQProps) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonId = useId();
  const panelId = useId();

  return (
    <div className="rounded-xl border border-slate-200 bg-white transition-colors hover:border-slate-300">
      <button
        id={buttonId}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 focus-visible:ring-offset-2"
      >
        <span className="flex min-w-0 flex-1 items-center gap-4">
          {icon && (
            <span
              aria-hidden="true"
              className="flex shrink-0 rounded-lg bg-blue-50 p-2.5 text-sky-700"
            >
              {icon}
            </span>
          )}
          <span className="font-semibold text-slate-900">{question}</span>
        </span>

        <ChevronDown
          aria-hidden="true"
          className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        aria-hidden={!isOpen}
        className={`grid transition-all duration-300 ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}