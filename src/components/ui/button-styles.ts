import {cn} from '@/lib/utils'

const variants = {
    primary: 'bg-accent text-on-accent hover:bg-accent-pressed',
    secondary: 'bg-selection text-on-selection hover:bg-selection-pressed',
    neutral: 'bg-inverse text-on-inverse hover:bg-inverse/85',
    outline: 'border border-outline bg-transparent text-ink hover:bg-panel',
    ghost: 'bg-transparent text-ink hover:bg-panel'
}

const sizes = {
    sm: 'min-h-9 gap-2 px-4 py-2',
    md: 'min-h-11 gap-2 px-5 py-2',
    lg: 'min-h-12 gap-3 px-6 py-3'
}

// The last icon sits in a disc inside the CTA, without a second interactive element.
const ctaSizes = {
    sm: 'min-h-9 gap-2 py-1.5 ps-4 pe-1.5 [&>svg:last-child]:size-6 [&>svg:last-child]:p-1',
    md: 'min-h-11 gap-3 py-2 ps-5 pe-2 [&>svg:last-child]:size-7 [&>svg:last-child]:p-1.5',
    lg: 'min-h-12 gap-3 py-2 ps-6 pe-2 [&>svg:last-child]:size-8 [&>svg:last-child]:p-2'
}

export type ButtonStyleProps = {
    variant?: keyof typeof variants | 'cta'
    shape?: 'pill' | 'rounded'
    size?: keyof typeof sizes
    className?: string
}

/** Shared by native buttons, Next.js links and anchors. */
export function buttonStyles({variant = 'primary', shape = 'pill', size = 'md', className}: ButtonStyleProps = {}) {
    return cn(
        'inline-flex w-fit max-w-full items-center justify-center text-center text-label-md wrap-anywhere',
        'transition-transform duration-(--motion-state-duration) ease-state motion-safe:active:scale-95 active:brightness-90',
        'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink disabled:pointer-events-none disabled:opacity-50',
        shape === 'rounded' ? 'rounded-control-rect' : 'rounded-control',
        variant === 'cta'
            ? [
                  variants.neutral,
                  ctaSizes[size],
                  '[&>svg:last-child]:rounded-control [&>svg:last-child]:bg-canvas [&>svg:last-child]:text-ink'
              ]
            : [variants[variant], sizes[size]],
        className
    )
}
