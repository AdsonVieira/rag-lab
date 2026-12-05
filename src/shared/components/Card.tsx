import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

export function Card({ children, className = '', ...rest }: CardProps) {
  return (
    <div
      className={`rounded-xl border border-border-subtle bg-bg-surface p-5 shadow-[0_1px_0_rgba(255,255,255,0.02)_inset] ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
