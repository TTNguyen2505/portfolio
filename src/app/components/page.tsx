import {ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Mail, X} from 'lucide-react'
import Link from 'next/link'
import {Badge, Button, buttonStyles, Container, Divider, Heading, Icon, IconButton, Tag} from '@/components/ui'

export const metadata = {
    title: 'Component Library | Osmo Editorial',
    description: 'A preview of the eight base components in the English and Vietnamese portfolio.'
}

const row = 'grid gap-6 py-12 md:grid-cols-[1fr_2fr] md:py-16'
const examples = 'flex flex-wrap items-center gap-3'

export default function ComponentsPage() {
    return (
        <Container as="main" id="top" className="min-h-screen bg-canvas text-ink">
            <nav aria-label="Component libraries" className="flex flex-wrap items-center justify-between gap-2 py-4">
                <Link className={buttonStyles({variant: 'ghost', size: 'sm', className: 'px-1 sm:px-4'})} href="/">
                    <Icon icon={ArrowLeft} size={16} /> Back to home
                </Link>
                <Link
                    className={buttonStyles({variant: 'outline', size: 'sm', className: 'px-3 sm:px-4'})}
                    href="/composites">
                    Review composites <Icon icon={ArrowRight} size={16} className="hidden sm:block" />
                </Link>
            </nav>
            <Divider variant="dashed" />

            <Container
                as="header"
                size="reading"
                className="flex flex-col items-center gap-4 px-0 py-12 text-center md:py-16">
                <Badge variant="eyebrow">Osmo Editorial · Base UI</Badge>
                <Heading as="h1" size="display">
                    Component library
                </Heading>
                <p className="text-body-lg text-muted">
                    Eight building blocks for the English and Vietnamese portfolio.
                </p>
                <a href="#buttons" className={buttonStyles({variant: 'cta', size: 'lg', className: 'mt-2'})}>
                    Explore components <Icon icon={ArrowDown} size={16} />
                </a>
            </Container>

            <Divider variant="dashed" />

            <section id="buttons" aria-labelledby="buttons-heading" className={row}>
                <div>
                    <p className="mb-2 text-mono-sm text-muted">01 / Actions</p>
                    <Heading id="buttons-heading" size="title">
                        Buttons and links
                    </Heading>
                </div>
                <div className="space-y-6">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <Button popoverTarget="contact">Contact me</Button>
                        <Button variant="outline" disabled>
                            View CV
                        </Button>
                        <Divider orientation="vertical" className="my-3" />
                        <IconButton icon={Mail} label="Send an email" popoverTarget="contact" />
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                        <a
                            href="https://github.com/TTNguyen2505/WordSprint"
                            className={buttonStyles({
                                variant: 'neutral',
                                shape: 'rounded',
                                className: 'w-full px-2 sm:w-fit sm:px-4'
                            })}>
                            View source code <Icon icon={ArrowUpRight} size={14} />
                        </a>
                        <a
                            href="https://github.com/TTNguyen2505"
                            className={buttonStyles({
                                variant: 'outline',
                                shape: 'rounded',
                                className: 'w-full px-2 sm:w-fit sm:px-4'
                            })}>
                            Visit GitHub <Icon icon={ArrowUpRight} size={14} />
                        </a>
                    </div>
                    <div className={examples} lang="vi">
                        <Button variant="cta" trailingIcon={ArrowRight} popoverTarget="contact-vi">
                            Liên hệ với mình
                        </Button>
                        <a href="#type" className={buttonStyles({variant: 'ghost', size: 'sm'})}>
                            Xem mẫu chữ tiếng Việt <Icon icon={ArrowDown} size={14} />
                        </a>
                    </div>
                </div>
                {(['en', 'vi'] as const).map((lang) => {
                    const vi = lang === 'vi'
                    const id = vi ? 'contact-vi' : 'contact'
                    return (
                        <div
                            key={lang}
                            lang={lang}
                            popover="auto"
                            id={id}
                            role="dialog"
                            aria-labelledby={id + '-heading'}
                            className="m-auto max-w-full rounded-card border border-line bg-raised p-card text-ink shadow-overlay">
                            <div className="mb-4 flex items-center justify-between gap-4">
                                <Heading as="h3" size="title" id={id + '-heading'}>
                                    {vi ? 'Liên hệ' : 'Contact'}
                                </Heading>
                                <IconButton
                                    icon={X}
                                    size="sm"
                                    label={vi ? 'Đóng' : 'Close'}
                                    popoverTarget={id}
                                    popoverTargetAction="hide"
                                />
                            </div>
                            <a href="mailto:trtrnguyen2505@gmail.com" className={buttonStyles({variant: 'secondary'})}>
                                <Icon icon={Mail} size={16} /> {vi ? 'Gửi email cho Nguyên' : 'Email Nathan'}
                            </a>
                        </div>
                    )
                })}
            </section>

            <Divider variant="dashed" />

            <section aria-labelledby="labels-heading" className={row}>
                <div>
                    <p className="mb-2 text-mono-sm text-muted">02 / Labels</p>
                    <Heading id="labels-heading" size="title">
                        Badges and tags
                    </Heading>
                </div>
                <div className="space-y-6">
                    <div className={examples}>
                        <Badge variant="eyebrow">Software Engineer (Intern / Fresher) · Ho Chi Minh City</Badge>
                        <Badge variant="outline">About Me</Badge>
                    </div>
                    <div className={examples}>
                        <Badge>In progress</Badge>
                        <Badge variant="accent">Featured</Badge>
                        <Badge variant="selection">Available</Badge>
                        <Badge variant="error">Needs attention</Badge>
                    </div>
                    <ul className="flex flex-wrap gap-2" aria-label="WordSprint technologies">
                        {['C++20', 'Qt 6 / QML', 'React 19', 'TypeScript', 'SQLite'].map((tag) => (
                            <li key={tag}>
                                <Tag>{tag}</Tag>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <Divider variant="dashed" />

            <section id="type" aria-labelledby="type-heading" className={row}>
                <div>
                    <p className="mb-2 text-mono-sm text-muted">03 / Type and layout</p>
                    <Heading id="type-heading" size="title">
                        Heading scale
                    </Heading>
                </div>
                <div className="min-w-0 space-y-6">
                    <Heading as="h3" size="headline">
                        Hi, I&apos;m Nathan Tran
                        <span lang="vi" className="block text-title-lg text-muted md:text-headline-md">
                            (Trần Trọng Nguyên)
                        </span>
                    </Heading>
                    <Divider />
                    <div lang="vi" className="space-y-3">
                        <Heading as="h3" size="group">
                            Một chút về mình và cách làm việc
                        </Heading>
                        <Heading as="h4" size="body">
                            Ấn tượng tốt bắt đầu từ trải nghiệm rõ ràng.
                        </Heading>
                    </div>
                </div>
            </section>

            <Divider />
            <footer className="flex flex-wrap items-center justify-between gap-4 py-6 text-label-sm text-muted">
                <code className="text-mono-sm">src/components/ui/</code>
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
