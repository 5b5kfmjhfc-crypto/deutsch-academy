import type { HTMLAttributes, ReactNode } from 'react'

export type CardVariant = 'default' | 'interactive' | 'lesson' | 'statistic'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant
  children: ReactNode
}

export function Card({
  variant = 'default',
  className = '',
  children,
  ...props
}: CardProps) {
  const cardClassName = [
    'ui-card',
    variant !== 'default' ? `ui-card--${variant}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div {...props} className={cardClassName}>
      {children}
    </div>
  )
}
