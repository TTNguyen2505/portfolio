import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center bg-canvas">
            <main className="flex w-full max-w-3xl flex-1 flex-col items-center justify-between bg-raised px-gutter py-section text-ink sm:items-start">
                <Image
                    className="h-5 w-[100px] dark:invert"
                    src="/next.svg"
                    alt="Next.js logo"
                    width={100}
                    height={20}
                />
                <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
                    <h1 className="max-w-xs text-headline-md">
                        To get started, edit the{' '}
                        <code className="rounded-media bg-panel px-1.5 py-0.5 font-mono text-[0.9em]">page.tsx</code>{' '}
                        file.
                    </h1>
                    <p className="max-w-md text-body-lg text-muted">
                        Looking for a starting point or more instructions? Head over to{' '}
                        <a
                            href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                            className="font-medium text-ink underline">
                            Templates
                        </a>{' '}
                        or the{' '}
                        <a
                            href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                            className="font-medium text-ink underline">
                            Learning
                        </a>{' '}
                        center.
                    </p>
                </div>
                <div className="flex flex-col gap-4 sm:flex-row">
                    <a
                        className="flex h-12 w-full items-center justify-center gap-2 rounded-control bg-accent px-5 text-label-md text-on-accent hover:bg-accent-pressed md:w-[158px]"
                        href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                        target="_blank"
                        rel="noopener noreferrer">
                        <Image
                            className="h-[14px] w-4"
                            src="/vercel.svg"
                            alt="Vercel logomark"
                            width={16}
                            height={14}
                        />
                        Deploy Now
                    </a>
                    <a
                        className="flex h-12 w-full items-center justify-center rounded-control border border-outline px-5 text-label-md hover:bg-panel md:w-[158px]"
                        href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
                        target="_blank"
                        rel="noopener noreferrer">
                        Documentation
                    </a>
                </div>
                <Link
                    className="mt-8 text-label-md text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    href="/components">
                    Browse the component library
                </Link>
            </main>
        </div>
    )
}
