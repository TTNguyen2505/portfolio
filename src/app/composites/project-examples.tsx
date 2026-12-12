'use client'

import {ArrowRight, ArrowUpRight} from 'lucide-react'
import {useState} from 'react'
import {MediaFrame, ProjectCard} from '@/components/composite'
import {buttonStyles, Divider, Icon} from '@/components/ui'

const examples = [
    {
        title: 'WordSprint',
        classification: 'Desktop vocabulary game · Team project',
        summary: 'An offline puzzle game for English learners, with timed challenges from A1 to C2.',
        tags: ['C++20', 'Qt 6 / QML', 'React 19', 'TypeScript', 'SQLite'],
        role: 'I chose the hybrid stack and connected the React interface to the native C++ backend through Qt WebChannel.',
        source: 'https://github.com/TTNguyen2505/WordSprint'
    },
    {
        title: 'BMP24 Processor',
        classification: 'Command-line image processing · Team project',
        summary: 'A C++ tool that reads 24-bit BMP files and applies pixel filters and geometric transformations.',
        tags: ['C++17', 'CMake', 'Ninja', 'Linear algebra', 'CLI'],
        role: 'I implemented the geometry and interpolation modules and separated public headers from their implementations.',
        source: 'https://github.com/TTNguyen2505/bmp24-processor'
    },
    {
        title: 'Personal Portfolio',
        classification: 'Bilingual portfolio · Personal project',
        summary: 'A portfolio for presenting my work in English and Vietnamese.',
        tags: ['Next.js', 'TypeScript', 'React', 'EN / VI'],
        role: 'I built the UI with semantic design tokens and shared components for both languages.',
        source: 'https://github.com/TTNguyen2505/portfolio'
    }
]

export function ProjectExamples() {
    const [active, setActive] = useState(examples[0])

    return (
        <div className="grid items-start gap-8 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr]">
            <div className="sticky top-6 hidden md:block" aria-live="polite">
                <ProjectCard
                    title={active.title}
                    summary={active.role}
                    media={<MediaFrame ratio="project" placeholder={active.title + ' · Preview'} />}
                    action={
                        <a
                            href={active.source}
                            aria-label={`View source code for ${active.title}`}
                            className={buttonStyles({
                                size: 'sm',
                                className: 'size-9 shrink-0 p-0'
                            })}>
                            <Icon icon={ArrowRight} size={16} />
                        </a>
                    }
                />
            </div>
            <ul className="space-y-8 md:space-y-3">
                {examples.map((project, index) => (
                    <li key={project.source}>
                        <ProjectCard
                            {...project}
                            selected={active === project}
                            onSelect={() => setActive(project)}
                            className="hidden md:block"
                        />
                        <div className="space-y-4 md:hidden">
                            {index > 0 && <Divider variant="dashed" className="mb-8" />}
                            <MediaFrame ratio="project" placeholder={project.title + ' · Preview'} />
                            <ProjectCard {...project} className="border-0 bg-transparent p-0" />
                            <p className="text-body-md text-muted">{project.role}</p>
                            <a
                                href={project.source}
                                aria-label={`View source code for ${project.title}`}
                                className={buttonStyles({shape: 'rounded'})}>
                                View source code <Icon icon={ArrowUpRight} size={14} />
                            </a>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
