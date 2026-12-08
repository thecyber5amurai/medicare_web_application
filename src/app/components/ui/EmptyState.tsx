import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export default function EmptyState({
  title,
  description,
  icon,
  action,
  className = "",
}: EmptyStateProps) {
  return (
    <section
      aria-labelledby="empty-state-title"
      className={[
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {icon && (
        <div
          aria-hidden="true"
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-sky-700"
        >
          {icon}
        </div>
      )}

      <h2
        id="empty-state-title"
        className="text-lg font-semibold text-slate-900"
      >
        {title}
      </h2>

      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-600">
        {description}
      </p>

      {action && <div className="mt-6">{action}</div>}
    </section>
  );
}
