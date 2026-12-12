import {clsx, type ClassValue} from 'clsx'
import {extendTailwindMerge} from 'tailwind-merge'

// Without the custom type scale, tailwind-merge treats text-label-md and text-ink as competing colors.
const twMerge = extendTailwindMerge({
    extend: {
        theme: {
            text: [
                'display-lg',
                'headline-lg',
                'headline-md',
                'title-lg',
                'body-lg',
                'body-md',
                'label-md',
                'label-sm',
                'mono-sm',
                'annotation'
            ],
            container: ['page', 'reading'],
            radius: ['control', 'control-rect', 'media', 'card', 'card-inner', 'showcase'],
            spacing: ['gutter', 'section', 'comparison', 'label', 'card', 'card-gap', 'card-inset']
        }
    }
})

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}
