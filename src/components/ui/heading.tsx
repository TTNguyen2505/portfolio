import type {HTMLAttributes} from 'react'
import {cn} from '@/lib/utils'

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
    as?: 'h1' | 'h2' | 'h3' | 'h4'
    size?: 'display' | 'headline' | 'group' | 'title' | 'body'
}

const headingSizes = {
    display: 'text-display-lg',
    headline: 'text-headline-lg',
    group: 'text-headline-md',
    title: 'text-title-lg',
    body: 'text-body-lg'
} as const

export function Heading({as: Element = 'h2', size = 'headline', className, ...props}: HeadingProps) {
    return <Element className={cn('text-balance wrap-anywhere text-ink', headingSizes[size], className)} {...props} />
}
