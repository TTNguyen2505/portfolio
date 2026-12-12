import type {HTMLAttributes} from 'react'
import {cn} from '@/lib/utils'

type DividerProps = HTMLAttributes<HTMLDivElement> & {
    orientation?: 'horizontal' | 'vertical'
    variant?: 'solid' | 'dashed'
}

export function Divider({orientation = 'horizontal', variant = 'solid', className, ...props}: DividerProps) {
    return (
        <div
            aria-orientation={orientation}
            className={cn(
                'shrink-0 border-line',
                orientation === 'horizontal' ? 'w-full border-t' : 'min-h-4 self-stretch border-s',
                variant === 'dashed' && 'border-dashed',
                className
            )}
            role="separator"
            {...props}
        />
    )
}
