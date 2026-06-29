import React from 'react';
import { cn } from '../../lib/utils';

export function Button({ 
  className, 
  variant = 'default', 
  size = 'default', 
  children, 
  disabled,
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-xl select-none';
  
  const variants = {
    default: 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/20',
    secondary: 'bg-slate-900 hover:bg-slate-800 text-white shadow-2xs',
    outline: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 shadow-2xs',
    ghost: 'hover:bg-slate-100 text-slate-600 hover:text-slate-900',
    destructive: 'bg-red-600 hover:bg-red-500 text-white shadow-md shadow-red-600/20',
  };

  const sizes = {
    sm: 'h-8 px-3 text-xs',
    default: 'h-10 px-4 py-2 text-xs',
    lg: 'h-12 px-6 text-sm',
    icon: 'h-9 w-9 p-0',
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
