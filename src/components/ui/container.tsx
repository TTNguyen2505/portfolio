import type {HTMLAttributes} from 'react'
import {cn} from '@/lib/utils'

type ContainerProps = HTMLAttributes<HTMLElement> & {
    as?: 'div' | 'main' | 'section' | 'header'
    size?: 'page' | 'reading'
}

export function Container({as: Element = 'div', size = 'page', className, ...props}: ContainerProps) {
    return (
        <Element
            className={cn('mx-auto w-full px-gutter', size === 'page' ? 'max-w-page' : 'max-w-reading', className)}
            {...props}
        />
    )
}
