import React from 'react';
import { FileQuestion } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from './Button';

export function EmptyState({ 
  icon: Icon = FileQuestion, 
  title = "No Data Found", 
  description = "There are no records matching your request.", 
  actionLabel, 
  onAction,
  className 
}) {
  return (
    <div className={cn("bg-white p-8 rounded-3xl border border-slate-200/80 shadow-2xs text-center flex flex-col items-center justify-center py-12", className)}>
      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3 border border-slate-200/60">
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="font-bold text-slate-900 text-sm">{title}</h4>
      <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">{description}</p>
      {actionLabel && (
        <Button onClick={onAction} size="sm" className="mt-4">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
