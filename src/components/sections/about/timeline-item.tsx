import type {ReactNode} from 'react'
import {Heading} from '@/components/ui'
import {cn} from '@/lib/utils'

type TimelineItemProps = {
    index: string
    period: string
    title: string
    description: string
    illustration: ReactNode
    className?: string
}

export function TimelineItem({index, period, title, description, illustration, className}: TimelineItemProps) {
    return (
        <li className={cn('relative grid grid-cols-[auto_minmax(0,1fr)] gap-3 sm:gap-6', className)}>
            <span className="mt-4 grid size-8 place-items-center self-start rounded-control bg-inverse text-mono-sm text-on-inverse ring-4 ring-canvas md:mt-0 md:self-center">
                {index}
            </span>
            <article className="space-y-3 rounded-card border border-line bg-raised p-card wrap-anywhere">
                <div className="mb-4 grid min-h-24 place-items-center rounded-media border border-dashed border-line bg-canvas">
                    {illustration}
                </div>
                <p className="text-mono-sm text-muted uppercase">{period}</p>
                <Heading as="h3" size="title">
                    {title}
                </Heading>
                <p className="text-body-md text-muted">{description}</p>
            </article>
        </li>
    )
}
