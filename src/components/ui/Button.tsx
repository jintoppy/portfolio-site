import { forwardRef } from 'react'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, href, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'

    const variants = {
      primary: 'bg-[#3b82f6] text-white hover:bg-[#2563eb] dark:bg-[#60a5fa] dark:hover:bg-[#3b82f6] focus-visible:ring-[#3b82f6]',
      secondary: 'bg-[#8b5cf6] text-white hover:bg-[#7c3aed] dark:bg-[#a78bfa] dark:hover:bg-[#8b5cf6] focus-visible:ring-[#8b5cf6]',
      outline: 'border-2 border-[#3b82f6] text-[#3b82f6] hover:bg-[#3b82f6] hover:text-white dark:border-[#60a5fa] dark:text-[#60a5fa] dark:hover:bg-[#60a5fa] dark:hover:text-[#0f172a]',
      ghost: 'hover:bg-[#f8fafc] dark:hover:bg-[#1e293b] text-[#0f172a] dark:text-[#f1f5f9]',
    }

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-6 py-2.5 text-base',
      lg: 'px-8 py-3 text-lg',
    }

    const buttonClasses = cn(
      baseStyles,
      variants[variant],
      sizes[size],
      className
    )

    if (href) {
      return (
        <a
          href={href}
          className={buttonClasses}
          {...(props as any)}
        >
          {children}
        </a>
      )
    }

    return (
      <button
        ref={ref}
        className={buttonClasses}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export { Button }
