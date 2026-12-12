import type {LucideIcon} from 'lucide-react'
import type {ComponentProps} from 'react'
import {cn} from '@/lib/utils'
import {buttonStyles, type ButtonStyleProps} from './button-styles'

type IconProps = {
    icon: LucideIcon
    label?: string
    className?: string
    size?: 14 | 16 | 20 | 24
    strokeWidth?: number
}

export function Icon({icon: IconComponent, label, className, size = 20, strokeWidth = 1.75}: IconProps) {
    return (
        <IconComponent
            aria-hidden={label ? undefined : true}
            aria-label={label}
            className={cn('shrink-0', className)}
            role={label ? 'img' : undefined}
            size={size}
            strokeWidth={strokeWidth}
        />
    )
}

export type IconButtonProps = Omit<ComponentProps<'button'>, 'aria-label' | 'children'> &
    Pick<ButtonStyleProps, 'shape' | 'size'> & {
        icon: LucideIcon
        label: string
        variant?: 'outline' | 'neutral' | 'ghost'
    }

const iconButtonSizes = {
    sm: {control: 'size-9', icon: 16},
    md: {control: 'size-11', icon: 20},
    lg: {control: 'size-12', icon: 24}
} as const

export function IconButton({
    icon,
    label,
    size = 'md',
    variant = 'outline',
    shape,
    className,
    type = 'button',
    ...props
}: IconButtonProps) {
    const dimensions = iconButtonSizes[size]
    return (
        <button
            aria-label={label}
            className={buttonStyles({
                variant,
                shape,
                size,
                className: cn('shrink-0 p-0', dimensions.control, className)
            })}
            type={type}
            {...props}>
            <Icon icon={icon} size={dimensions.icon} />
        </button>
    )
}
