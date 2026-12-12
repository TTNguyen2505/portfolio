import {ImageIcon} from 'lucide-react'
import type {HTMLAttributes, ReactNode} from 'react'
import {Badge, Icon} from '@/components/ui'
import {cn} from '@/lib/utils'

const ratios = {
    landscape: 'aspect-[4/3]',
    project: 'aspect-[16/10]',
    wide: 'aspect-video',
    square: 'aspect-square',
    portrait: 'aspect-[3/4]'
} as const

type MediaFrameProps = Omit<HTMLAttributes<HTMLElement>, 'children' | 'placeholder'> & {
    ratio?: keyof typeof ratios
    caption?: string
    frameClassName?: string
} & ({children: ReactNode; placeholder?: never} | {children?: never; placeholder: string})

export function MediaFrame({
    children,
    placeholder,
    ratio = 'landscape',
    caption,
    frameClassName,
    className,
    ...props
}: MediaFrameProps) {
    return (
        <figure className={cn('min-w-0', className)} {...props}>
            <div
                className={cn(
                    'relative isolate overflow-hidden rounded-media border border-line bg-panel',
                    ratios[ratio],
                    frameClassName
                )}>
                {placeholder !== undefined ? (
                    <div className="absolute inset-0 grid place-items-center bg-accent/10 p-2 text-center before:absolute before:inset-0 before:-z-10 before:bg-[repeating-linear-gradient(135deg,transparent_0_12px,var(--bg-accent)_12px_13px)] before:opacity-10">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            className="absolute inset-0 -z-10 size-full text-accent-ink/25">
                            <path
                                d="M0 0 100 100 M100 0 0 100"
                                stroke="currentColor"
                                strokeDasharray="8 8"
                                vectorEffect="non-scaling-stroke"
                            />
                        </svg>
                        <Badge variant="outline" className="gap-2 border-accent/25 text-mono-sm uppercase">
                            <Icon icon={ImageIcon} size={16} className="text-accent-ink" />
                            {placeholder}
                        </Badge>
                    </div>
                ) : (
                    children
                )}
            </div>
            {caption && <figcaption className="mt-2 text-label-sm text-muted">{caption}</figcaption>}
        </figure>
    )
}
