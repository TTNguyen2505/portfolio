import {Check} from 'lucide-react'
import type {ReactNode} from 'react'
import {Badge, Heading, Icon, Tag} from '@/components/ui'
import {cn} from '@/lib/utils'

type ProjectCardProps = {
    title: string
    classification?: string
    summary: string
    tags?: readonly string[]
    media?: ReactNode
    className?: string
} & (
    {action?: ReactNode; selected?: never; onSelect?: never} | {action?: never; selected: boolean; onSelect: () => void}
)

export function ProjectCard({
    title,
    classification,
    summary,
    tags = [],
    media,
    action,
    selected,
    onSelect,
    className
}: ProjectCardProps) {
    return (
        <article
            className={cn(
                'relative min-w-0 rounded-card border-2 border-line bg-raised text-ink',
                media ? 'space-y-2 bg-panel p-card-inset' : 'p-4',
                onSelect &&
                    'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ink',
                selected ? 'border-ink bg-selection/10' : onSelect && 'hover:border-outline',
                className
            )}>
            {media}
            <div
                className={cn(
                    'flex items-center gap-3',
                    media && 'rounded-card-inner border border-line bg-raised p-3'
                )}>
                <div className="min-w-0 flex-1 space-y-2 wrap-anywhere">
                    <Heading as="h3" size="title" className="text-left">
                        {onSelect ? (
                            <button
                                type="button"
                                aria-pressed={selected}
                                onClick={selected ? undefined : onSelect}
                                onFocus={selected ? undefined : onSelect}
                                className="flex w-full cursor-pointer items-center justify-between gap-2 text-left after:absolute after:inset-0 focus-visible:outline-none">
                                {title}
                                {selected && (
                                    <Badge variant="selection" className="size-6 shrink-0 justify-center p-0">
                                        <Icon icon={Check} size={16} />
                                    </Badge>
                                )}
                            </button>
                        ) : (
                            title
                        )}
                    </Heading>
                    {classification && <p className="text-label-sm text-muted">{classification}</p>}
                    <p className="text-body-md text-muted">{summary}</p>
                    {tags.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                            {tags.map((tag) => (
                                <li key={tag} className="max-w-full">
                                    <Tag>{tag}</Tag>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                {action}
            </div>
        </article>
    )
}
