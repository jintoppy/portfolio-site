import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/cn'

export interface SectionContainerProps extends HTMLAttributes<HTMLElement> {
  id?: string
  title?: string
  subtitle?: string
  children: ReactNode
}

export function SectionContainer({
  id,
  title,
  subtitle,
  children,
  className,
  ...props
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn('section container-custom', className)}
      {...props}
    >
      {(title || subtitle) && (
        <div className="mb-12 text-center">
          {title && (
            <h2 className="mb-3 text-3xl font-bold text-[#0f172a] dark:text-[#f1f5f9] md:text-4xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-lg text-[#64748b] dark:text-[#94a3b8]">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </section>
  )
}
