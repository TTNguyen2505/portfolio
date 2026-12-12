import type {ButtonHTMLAttributes, ReactNode} from 'react'
import type {LucideIcon} from 'lucide-react'
import {buttonStyles, type ButtonStyleProps} from './button-styles'
import {Icon} from './icon'

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
    ButtonStyleProps & {
        leadingIcon?: LucideIcon
        trailingIcon?: LucideIcon
        children: ReactNode
    }

const iconSizes = {sm: 14, md: 16, lg: 20} as const

export function Button({
    variant,
    shape,
    size = 'md',
    leadingIcon,
    trailingIcon,
    className,
    children,
    type = 'button',
    ...props
}: ButtonProps) {
    return (
        <button className={buttonStyles({variant, shape, size, className})} type={type} {...props}>
            {leadingIcon && <Icon icon={leadingIcon} size={iconSizes[size]} />}
            {children}
            {trailingIcon && <Icon icon={trailingIcon} size={iconSizes[size]} />}
        </button>
    )
}
