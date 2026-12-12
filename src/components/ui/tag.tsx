import type {HTMLAttributes} from 'react'
import {cn} from '@/lib/utils'

export function Tag({className, ...props}: HTMLAttributes<HTMLSpanElement>) {
    return (
        <span
            className={cn(
                'inline-flex max-w-full items-center rounded-control border border-line bg-canvas px-2 py-1 text-mono-sm wrap-anywhere text-ink',
                className
            )}
            {...props}
        />
    )
}
