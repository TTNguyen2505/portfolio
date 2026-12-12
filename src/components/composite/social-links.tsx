import {Clock3, type LucideIcon} from 'lucide-react'
import {Badge, buttonStyles, Icon} from '@/components/ui'
import {cn} from '@/lib/utils'

export type SocialLinkItem = {
    label: string
    icon: LucideIcon
} & ({href: string; external?: boolean; pendingLabel?: never} | {href?: never; external?: never; pendingLabel: string})

type SocialLinksProps = {
    links: readonly SocialLinkItem[]
    variant?: 'labeled' | 'icons' | 'text' | 'responsive'
    className?: string
}

export function SocialLinks({links, variant = 'labeled', className}: SocialLinksProps) {
    if (!links.length) return null

    const textOnly = variant === 'text'
    const linkStyle = buttonStyles({
        variant: 'ghost',
        size: textOnly ? 'sm' : 'md',
        className: cn(
            'text-left text-accent-ink',
            textOnly
                ? 'rounded-none px-0 underline underline-offset-4 hover:bg-transparent hover:text-ink'
                : 'min-w-11 bg-accent/10 px-3 hover:bg-accent hover:text-on-accent'
        )
    })

    return (
        <ul className={cn('flex flex-wrap items-center gap-2', className)}>
            {links.map(({label, href, icon, external, pendingLabel}) => {
                const destination = href?.trim()
                const available = destination && !destination.startsWith('#')
                const content = (
                    <>
                        {!textOnly && (
                            <span className="relative shrink-0">
                                <Icon icon={icon} />
                                {!available && variant !== 'labeled' && (
                                    <Icon
                                        icon={Clock3}
                                        size={14}
                                        className={cn(
                                            'absolute -right-2 -bottom-1 rounded-control bg-panel',
                                            variant === 'responsive' && 'md:hidden'
                                        )}
                                    />
                                )}
                            </span>
                        )}
                        <span
                            className={cn(
                                'min-w-0 wrap-anywhere',
                                variant === 'icons' && 'sr-only',
                                variant === 'responsive' && 'sr-only md:not-sr-only'
                            )}>
                            {label}
                            {!available && pendingLabel && ` (${pendingLabel})`}
                        </span>
                    </>
                )
                return (
                    <li key={label} className="max-w-full min-w-0">
                        {available ? (
                            <a
                                className={linkStyle}
                                href={destination}
                                target={external ? '_blank' : undefined}
                                rel={external ? 'noopener noreferrer' : undefined}>
                                {content}
                            </a>
                        ) : (
                            <Badge
                                className={cn(
                                    'text-label-md',
                                    textOnly
                                        ? 'min-h-9 bg-transparent px-0'
                                        : 'min-h-11 min-w-11 justify-center gap-2 px-3'
                                )}
                                title={pendingLabel}>
                                {content}
                            </Badge>
                        )}
                    </li>
                )
            })}
        </ul>
    )
}
