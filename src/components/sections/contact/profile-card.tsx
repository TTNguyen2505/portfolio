import type {ReactNode} from 'react'
import {SocialLinks, type SocialLinkItem} from '@/components/composite'
import {Heading} from '@/components/ui'
import {cn} from '@/lib/utils'

type ProfileCardProps = {
    name: string
    role: string
    initials: string
    avatar?: ReactNode
    affiliation: string
    location: string
    socials?: readonly SocialLinkItem[]
    actions?: ReactNode
    className?: string
}

export function ProfileCard({
    name,
    role,
    initials,
    avatar,
    affiliation,
    location,
    socials = [],
    actions,
    className
}: ProfileCardProps) {
    return (
        <article
            className={cn(
                'flex min-w-0 flex-col gap-4 rounded-card border border-line bg-raised p-card wrap-anywhere',
                className
            )}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-control border border-line bg-panel text-title-lg text-ink">
                    {avatar ?? initials}
                </div>
                <div className="min-w-0 space-y-1">
                    <Heading as="h3" size="title">
                        {name}
                    </Heading>
                    <p className="text-body-md text-muted">{role}</p>
                </div>
            </div>
            <div className="space-y-1 text-body-md">
                <p>{affiliation}</p>
                <p>{location}</p>
            </div>
            <SocialLinks links={socials} className="flex-col items-start gap-1" />
            {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
        </article>
    )
}
