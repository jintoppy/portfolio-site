import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode
  variant?: 'default' | 'skill' | 'tech'
  icon?: ReactNode
}

export function Badge({ children, className, variant = 'default', icon, ...props }: BadgeProps) {
  const variants = {
    default: 'bg-[#e0e7ff] text-[#3730a3] dark:bg-[#312e81] dark:text-[#a5b4fc]',
    skill: 'bg-[#dbeafe] text-[#1e40af] dark:bg-[#1e3a8a] dark:text-[#93c5fd]',
    tech: 'bg-[#f3e8ff] text-[#6b21a8] dark:bg-[#581c87] dark:text-[#d8b4fe]',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium transition-all duration-200 hover:scale-105',
        variants[variant],
        className
      )}
      {...props}
    >
      {icon && <span className="text-base">{icon}</span>}
      {children}
    </span>
  )
}
