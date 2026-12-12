import type {HTMLAttributes} from 'react'
import {cn} from '@/lib/utils'

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
    variant?: 'neutral' | 'accent' | 'selection' | 'error' | 'eyebrow' | 'outline'
}

const badgeVariants = {
    neutral: 'bg-panel text-muted',
    accent: 'bg-accent-subtle text-on-accent-subtle',
    selection: 'bg-selection text-on-selection',
    error: 'bg-error text-on-error',
    eyebrow: 'border border-dashed border-line px-3 text-center text-mono-sm text-muted uppercase',
    outline: 'border border-line bg-raised px-4 py-2 text-ink'
} as const

export function Badge({variant = 'neutral', className, ...props}: BadgeProps) {
    return (
        <span
            className={cn(
                'inline-flex min-h-6 max-w-full items-center rounded-control px-2.5 py-1 text-label-sm wrap-anywhere',
                badgeVariants[variant],
                className
            )}
            {...props}
        />
    )
}
