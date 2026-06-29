import React from 'react';
import { ChevronRight } from 'lucide-react';

export function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
          <span className={idx === items.length - 1 ? "text-blue-600 font-semibold" : "hover:text-slate-700"}>
            {item}
          </span>
        </React.Fragment>
      ))}
    </nav>
  );
}
