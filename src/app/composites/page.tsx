import {
    ArrowLeft,
    ArrowUp,
    Mail,
    MessagesSquare,
    Network,
    PanelsTopLeft,
    Share2,
    Workflow,
    createLucideIcon
} from 'lucide-react'
import Link from 'next/link'
import {MediaFrame, SocialLinks, type SocialLinkItem} from '@/components/composite'
import {TimelineItem} from '@/components/sections/about/timeline-item'
import {ProfileCard} from '@/components/sections/contact/profile-card'
import {Badge, buttonStyles, Container, Divider, Heading, Icon} from '@/components/ui'
import {ProjectExamples} from './project-examples'

export const metadata = {
    title: 'Composite Components | Osmo Editorial',
    description: 'Project cards, media frames and social links in the English and Vietnamese portfolio.'
}

// The current Lucide set does not include brand marks.
const GitHub = createLucideIcon('GitHub', [
    [
        'path',
        {
            d: 'M9 22v-3c-4 1-4-2-6-3m12 6v-4a4 4 0 0 0-1-3c4-.5 6-2 6-6a5 5 0 0 0-1.5-3.6A5 5 0 0 0 18 2s-1 0-3.4 1.4a12 12 0 0 0-5.2 0C7 2 6 2 6 2a5 5 0 0 0-.5 3.4A5 5 0 0 0 4 9c0 4 2 5.5 6 6a4 4 0 0 0-1 3v1',
            key: 'outline'
        }
    ]
])
const LinkedIn = createLucideIcon('LinkedIn', [
    ['circle', {cx: '4', cy: '4', r: '2', key: 'dot'}],
    ['path', {d: 'M2 9h4v12H2zM10 21V9h4v1.5A4.5 4.5 0 0 1 22 14v7h-4v-7a2 2 0 0 0-4 0v7z', key: 'letters'}]
])
const links = [
    {label: 'Email', icon: Mail, href: 'mailto:trtrnguyen2505@gmail.com'},
    {label: 'GitHub', icon: GitHub, href: 'https://github.com/TTNguyen2505', external: true},
    {label: 'LinkedIn', icon: LinkedIn, pendingLabel: 'Soon'}
] as const satisfies readonly SocialLinkItem[]

const milestones = [
    {
        period: '2026–2027',
        title: 'CS fundamentals',
        icon: Network,
        description: 'Complete my IT degree at UTC2 and join a team as an intern or fresher.'
    },
    {
        period: '2027–2028',
        title: 'Production ownership',
        icon: MessagesSquare,
        description: 'Build and maintain features from interface to database.'
    },
    {
        period: '2028–2030',
        title: 'AI-integrated systems',
        icon: Workflow,
        description: 'Integrate semantic search and evaluation into production data flows.'
    },
    {
        period: '2030–2032',
        title: 'Architecture and mentorship',
        icon: PanelsTopLeft,
        description: 'Design services for changing workloads and mentor teammates through reviews and debugging.'
    },
    {
        period: '2032–2033',
        title: 'Senior software engineer',
        icon: Share2,
        description: 'Connect long-term product goals to technical decisions across the team.'
    }
]

const section = 'space-y-6 py-12 md:py-16'
const note =
    'rounded-media border border-dashed border-line bg-raised p-4 text-label-md text-muted md:absolute md:max-w-64'

export default function CompositesPage() {
    return (
        <Container as="main" id="top" className="min-h-screen bg-canvas text-ink">
            <nav aria-label="Component libraries" className="flex flex-wrap items-center justify-between gap-2 py-4">
                <Link
                    className={buttonStyles({variant: 'ghost', size: 'sm', className: 'px-1 sm:px-4'})}
                    href="/components">
                    <Icon icon={ArrowLeft} size={16} /> Base components
                </Link>
                <a
                    href="#page-examples"
                    className={buttonStyles({variant: 'outline', size: 'sm', className: 'px-2 sm:px-4'})}>
                    Page examples
                </a>
            </nav>
            <Divider variant="dashed" />
            <header className="space-y-4 pt-12 text-center md:pt-16">
                <Badge variant="eyebrow">Osmo Editorial · Shared UI</Badge>
                <Heading as="h1" size="display">
                    Composite components
                </Heading>
            </header>

            <section aria-labelledby="project-card-heading" className={section}>
                <div>
                    <p className="mb-2 text-mono-sm text-muted">01 / ProjectCard</p>
                    <Heading id="project-card-heading" size="title">
                        Project cards
                    </Heading>
                    <p className="mt-2 hidden text-body-md text-muted md:block">
                        Click a project or use Tab to update its preview.
                    </p>
                </div>
                <ProjectExamples />
            </section>

            <Divider variant="dashed" />

            <section aria-labelledby="media-frame-heading" className={section}>
                <div>
                    <p className="mb-2 text-mono-sm text-muted">02 / MediaFrame</p>
                    <Heading id="media-frame-heading" size="title">
                        Media frames
                    </Heading>
                </div>
                <div className="relative rounded-card border border-line bg-panel">
                    <MediaFrame
                        ratio="landscape"
                        placeholder="Avatar · Nathan Tran"
                        frameClassName="rounded-card border-0 md:aspect-[3/2] lg:aspect-[2/1]"
                    />
                    <div className="space-y-3 p-3 md:space-y-0 md:p-0">
                        <div className={`${note} top-6 left-6 flex flex-wrap items-center justify-between gap-2`}>
                            <strong className="text-title-lg text-ink">UTC2</strong>
                            <span>Information Technology · HCMC</span>
                        </div>
                        <blockquote className={`${note} right-6 bottom-20 md:text-right`}>
                            <p className="mb-2 text-body-lg text-ink">Favorite quote</p>
                            <p className="italic">“Make it work, make it right, make it fast.” — Kent Beck</p>
                        </blockquote>
                    </div>
                    <SocialLinks
                        variant="responsive"
                        links={links}
                        className="inset-x-0 -bottom-px mx-auto w-fit max-w-full justify-center rounded-t-card border border-b-0 border-line bg-canvas px-4 pt-2 md:absolute"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
                    {(['wide', 'landscape', 'square', 'portrait'] as const).map((ratio, index) => (
                        <MediaFrame
                            key={ratio}
                            ratio={ratio}
                            caption={ratio}
                            frameClassName={ratio === 'landscape' ? 'mx-2 mt-2 mb-4 -rotate-3 border-ink' : undefined}>
                            <div className="grid h-full place-items-center text-mono-sm text-muted">
                                {['16 / 9', '4 / 3', '1 / 1', '3 / 4'][index]}
                            </div>
                        </MediaFrame>
                    ))}
                </div>
            </section>

            <Divider variant="dashed" />

            <section
                aria-labelledby="social-links-heading"
                className="grid gap-6 py-12 md:grid-cols-[1fr_2fr] md:py-16">
                <div>
                    <p className="mb-2 text-mono-sm text-muted">03 / SocialLinks</p>
                    <Heading id="social-links-heading" size="title">
                        Social links
                    </Heading>
                </div>
                <div className="space-y-4">
                    <SocialLinks links={links} />
                    <Divider />
                    <SocialLinks links={links} variant="icons" />
                    <Divider />
                    <SocialLinks links={links} variant="text" className="gap-x-6 uppercase" />
                </div>
            </section>

            <Divider variant="dashed" />

            <aside
                id="page-examples"
                aria-label="Page examples"
                className="grid items-start gap-12 py-12 lg:grid-cols-2 lg:py-16">
                <section aria-labelledby="timeline-heading" className="space-y-6">
                    <div>
                        <p className="mb-2 text-mono-sm text-muted">About / TimelineItem</p>
                        <Heading id="timeline-heading" size="title">
                            Timeline items
                        </Heading>
                    </div>
                    <ol className="relative space-y-6 before:absolute before:inset-y-0 before:left-4 before:w-px before:bg-line">
                        {milestones.map(({icon, ...milestone}, index) => (
                            <TimelineItem
                                key={milestone.period}
                                index={String(index + 1).padStart(2, '0')}
                                {...milestone}
                                illustration={<Icon icon={icon} size={24} />}
                            />
                        ))}
                    </ol>
                </section>

                <section aria-labelledby="profile-card-heading" className="space-y-6 lg:sticky lg:top-6">
                    <div>
                        <p className="mb-2 text-mono-sm text-muted">Contact / ProfileCard</p>
                        <Heading id="profile-card-heading" size="title">
                            Profile card
                        </Heading>
                    </div>
                    <div lang="vi">
                        <ProfileCard
                            name="Trần Trọng Nguyên (Nathan)"
                            role="Software Engineer (Intern / Fresher)"
                            initials="NT"
                            affiliation="UTC2 · Công nghệ thông tin"
                            location="TP. Hồ Chí Minh, Việt Nam · UTC+7"
                            socials={[
                                {...links[0], label: 'trtrnguyen2505@gmail.com'},
                                {...links[1], label: 'github.com/TTNguyen2505'},
                                {...links[2], pendingLabel: 'Sắp cập nhật'}
                            ]}
                        />
                    </div>
                </section>
            </aside>
            <Divider />
            <footer className="flex flex-wrap items-center justify-between gap-4 py-6">
                <code className="text-mono-sm text-muted">src/components/composite/</code>
                <a
                    href="#top"
                    aria-label="Back to top"
                    className={buttonStyles({variant: 'neutral', shape: 'rounded', className: 'size-11 p-0'})}>
                    <Icon icon={ArrowUp} size={16} />
                </a>
            </footer>
        </Container>
    )
}
