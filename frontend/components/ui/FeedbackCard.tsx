'use client'

import { LucideIcon } from 'lucide-react'

interface FeedbackCardProps {
  title: string
  icon: LucideIcon
  items?: string[]
  content?: string
  variant?: 'default' | 'success' | 'warning' | 'error'
}

export function FeedbackCard({
  title,
  icon: Icon,
  items,
  content,
  variant = 'default',
}: FeedbackCardProps) {
  const variantStyles = {
    default: 'bg-card border-border',
    success: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950 dark:border-emerald-800',
    warning: 'bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-800',
    error: 'bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800',
  }

  const iconColorStyles = {
    default: 'text-primary',
    success: 'text-emerald-600 dark:text-emerald-400',
    warning: 'text-amber-600 dark:text-amber-400',
    error: 'text-red-600 dark:text-red-400',
  }

  return (
    <div
      className={`rounded-lg border p-6 ${variantStyles[variant]}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <Icon className={`w-5 h-5 ${iconColorStyles[variant]}`} />
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>

      {items && items.length > 0 && (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li
              key={index}
              className="flex gap-3 text-sm text-card-foreground"
            >
              <span className="text-primary font-bold">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}

      {content && (
        <p className="text-sm text-card-foreground leading-relaxed whitespace-pre-wrap">
          {content}
        </p>
      )}
    </div>
  )
}
