import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'lime' | 'emerald' | 'danger' | 'warning' | 'neutral' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'lime',
  size = 'sm',
  className,
  dot = false,
}) => {
  const variantStyles = {
    lime: 'bg-[#B7FF3C]/10 text-[#B7FF3C] border-[#B7FF3C]/25',
    emerald: 'bg-[#35D49A]/10 text-[#35D49A] border-[#35D49A]/25',
    danger: 'bg-[#FF5F65]/10 text-[#FF5F65] border-[#FF5F65]/25',
    warning: 'bg-[#F7D038]/10 text-[#F7D038] border-[#F7D038]/25',
    neutral: 'bg-[#1C2225] text-[#929B9E] border-[#242B2E]',
    outline: 'bg-transparent text-[#F4F7F4] border-[#242B2E]',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 rounded-full',
    md: 'text-xs px-3 py-1 rounded-full',
  };

  const dotColors = {
    lime: 'bg-[#B7FF3C]',
    emerald: 'bg-[#35D49A]',
    danger: 'bg-[#FF5F65]',
    warning: 'bg-[#F7D038]',
    neutral: 'bg-[#929B9E]',
    outline: 'bg-[#F4F7F4]',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium border font-mono tracking-tight select-none',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
    >
      {dot && (
        <span
          className={cn('w-1.5 h-1.5 rounded-full animate-pulse', dotColors[variant])}
        />
      )}
      {children}
    </span>
  );
};
