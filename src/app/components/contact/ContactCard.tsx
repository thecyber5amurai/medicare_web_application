import { ReactNode } from 'react';

interface ContactCardProps {
  icon: ReactNode;
  label: string;
  title: string | ReactNode;
  description?: string | ReactNode;
  badge?: {
    text: string;
    variant?: 'blue' | 'slate'
  };
  children?: ReactNode; 
}

export default function ContactCard({ icon, label, title, description, badge, children }: ContactCardProps) {
  return (
    <div className="flex items-start justify-between p-4 rounded-xl bg-slate-100 border border-slate-100">
      <div className="flex items-start space-x-3 w-full">
        {/* Icon Wrapper */}
        <div className="p-2.5 bg-blue-50 text-blue-600 rounded-lg shrink-0">
          {icon}
        </div>

        {/* Content Area */}
        <div className="w-full">
          <span className="text-sm font-semibold tracking-wider text-slate-500 uppercase">
            {label}
          </span>
          <div className="text-base font-bold text-slate-900 mt-0.5">
            {title}
          </div>
          {description && (
            <p className="text-sm text-slate-500 mt-0.5">{description}</p>
          )}
          {children}
        </div>
      </div>

      {/* Optional Status Badge */}
      {badge && (
        <span
          className={`text-xs font-medium px-2.5 py-1 rounded-full whitespace-nowrap ml-2 shrink-0 ${badge.variant === 'slate'
              ? 'bg-slate-200 text-slate-700'
              : 'bg-blue-50/80 text-sky-700'
            }`}
        >
          {badge.text}
        </span>
      )}
    </div>
  );
}