import Image from "next/image";
import {
  CapsuleBadge,
  Mark,
  StudioSeal,
  WordmarkPrefix,
} from "@/components/BrandMark";
import { ContactProvider, SayHelloButton } from "@/components/ContactContext";
import { Navbar } from "@/components/Navbar";
import { studio } from "@/data/studio";

export default function HomePage() {
  return (
    <ContactProvider>
      <div id='top' className='relative flex min-h-screen flex-col'>
        <Navbar />

        <main className='mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 pb-24 sm:px-6'>
          {/* Hero — open Swiss typography directly on canvas */}
          <section
            aria-label='introduction'
            className='pt-14 pb-20 sm:pt-24 sm:pb-28'>
            <div className='flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-fg-muted'>
              <span className='inline-flex items-center gap-2'>
                <Mark size={11} className='shrink-0 text-coral' />
                <span>{studio.hero.metaLeft}</span>
              </span>
              <span>
                {studio.location} · {studio.founded}
              </span>
            </div>

            <div className='mt-12 max-w-3xl sm:mt-16'>
              <h1 className='font-display text-4xl leading-[1.04] font-bold tracking-[-0.04em] text-fg lowercase sm:text-6xl md:text-[68px]'>
                {studio.hero.headlineLine1}
                <br />
                {studio.hero.headlineLine2}
              </h1>
              <p className='mt-7 max-w-xl text-base leading-relaxed text-fg-secondary sm:text-lg'>
                {studio.hero.description}
              </p>

              <div className='mt-10 flex flex-wrap items-center gap-5'>
                <SayHelloButton className='inline-flex items-center rounded-full bg-pill px-5 py-2.5 font-mono text-xs font-medium text-pill-text transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral' />
                <a
                  href='#work'
                  className='inline-flex items-center gap-1.5 font-mono text-xs text-fg-secondary transition-colors hover:text-fg'>
                  selected work
                  <span aria-hidden='true' className='text-coral'>
                    ↓
                  </span>
                </a>
                <a
                  href={`mailto:${studio.email}`}
                  className='ml-auto hidden items-center gap-1 font-mono text-xs text-coral transition-colors hover:text-coral-deep sm:inline-flex'>
                  {studio.domain}
                  <span aria-hidden='true'>↗</span>
                </a>
              </div>
            </div>
          </section>

          {/* 01 work */}
          <section
            id='work'
            className='scroll-mt-24 py-20 sm:py-28'>
            <div className='flex flex-col justify-between gap-3 pb-10 sm:flex-row sm:items-end'>
              <div>
                <p className='font-mono text-xs lowercase'>
                  <span className='text-coral'>01</span>{" "}
                  <span className='text-fg-muted'>/ work</span>
                </p>
                <h2 className='mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-fg lowercase sm:text-3xl'>
                  selected work
                </h2>
              </div>
              <p className='font-mono text-xs text-fg-muted'>
                {String(studio.work.length).padStart(2, "0")} projects
              </p>
            </div>

            <div className='space-y-12 sm:space-y-16'>
              {studio.work.map((project) => (
                <article
                  key={project.id}
                  className='group transition-colors'>
                  <div className='grid gap-6 md:grid-cols-12 md:items-start'>
                    <div className='flex items-start gap-3.5 md:col-span-3'>
                      <span className='mt-0.5 h-11 w-11 shrink-0 overflow-hidden rounded-[11px] bg-elevated ring-1 ring-line'>
                        <Image
                          src={project.logoDark}
                          alt={`${project.title} app icon`}
                          width={44}
                          height={44}
                          className='theme-only-dark h-full w-full object-cover'
                        />
                        <Image
                          src={project.logoLight}
                          alt={`${project.title} app icon`}
                          width={44}
                          height={44}
                          className={
                            project.logoLightPadded
                              ? "theme-only-light h-full w-full object-contain p-2"
                              : "theme-only-light h-full w-full object-cover"
                          }
                        />
                      </span>
                      <div>
                        <div className='flex items-baseline gap-2.5 font-mono text-xs'>
                          <span className='text-coral'>{project.index}</span>
                          <span className='text-fg-muted'>{project.year}</span>
                        </div>
                        <h3 className='mt-1 font-display text-xl font-semibold tracking-[-0.025em] text-fg lowercase sm:text-2xl'>
                          {project.title}
                        </h3>
                        <p className='mt-0.5 font-mono text-xs text-fg-muted'>
                          {project.category}
                        </p>
                      </div>
                    </div>

                    <div className='md:col-span-6'>
                      <p className='text-sm leading-relaxed text-fg-secondary sm:text-[15px]'>
                        {project.summary}
                      </p>

                      {project.href && (
                        <div className='mt-4 flex flex-wrap items-center gap-5 font-mono text-xs'>
                          <a
                            href={project.href}
                            target='_blank'
                            rel='noreferrer'
                            className='inline-flex items-center gap-1 text-coral transition-colors hover:text-coral-deep'>
                            {project.hrefLabel ?? "visit"}
                            <span aria-hidden='true'>↗</span>
                          </a>
                        </div>
                      )}
                    </div>

                    <div className='flex flex-col items-start gap-2.5 md:col-span-3 md:items-end'>
                      <span className='font-mono text-[11px] text-fg-muted'>
                        {project.metrics}
                      </span>
                      <p className='font-mono text-[11px] text-fg-secondary md:text-right'>
                        {project.stack.join(" · ")}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 02 about */}
          <section
            id='about'
            className='scroll-mt-24 py-20 sm:py-28'>
            <div className='pb-10'>
              <p className='font-mono text-xs lowercase'>
                <span className='text-coral'>02</span>{" "}
                <span className='text-fg-muted'>/ about</span>
              </p>
              <h2 className='mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-fg lowercase sm:text-3xl'>
                how we work
              </h2>
            </div>

            <div className='grid gap-12 lg:grid-cols-12'>
              <div className='lg:col-span-6'>
                <p className='font-display text-xl leading-snug font-semibold tracking-[-0.02em] text-fg lowercase'>
                  {studio.about.lead}
                </p>
                <p className='mt-4 text-sm leading-relaxed text-fg-secondary sm:text-[15px]'>
                  {studio.about.body}
                </p>

                <p className='mt-7 font-mono text-xs leading-relaxed text-fg-muted'>
                  {studio.about.capabilities.join(" · ")}
                </p>

                <div className='mt-8'>
                  <CapsuleBadge
                    tone='coral-tint'
                    label={studio.availability}
                  />
                </div>
              </div>

              <div className='space-y-8 lg:col-span-6'>
                {studio.about.principles.map((p) => (
                  <div key={p.index}>
                    <div className='flex items-baseline gap-2.5'>
                      <span className='font-mono text-xs text-coral'>
                        {p.index}
                      </span>
                      <h3 className='font-display text-base font-semibold tracking-[-0.02em] text-fg lowercase'>
                        {p.title}
                      </h3>
                    </div>
                    <p className='mt-2 text-sm leading-relaxed text-fg-secondary'>
                      {p.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Closing CTA — open editorial band */}
          <section
            aria-label='contact call to action'
            className='pt-16 sm:pt-24'>
            <div className='flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end'>
              <div>
                <StudioSeal />
                <p className='mt-4 max-w-md text-sm leading-relaxed text-fg-secondary'>
                  have a project in mind or just want to say hi?
                </p>
              </div>
              <div className='flex flex-wrap items-center gap-4'>
                <SayHelloButton className='rounded-full bg-pill px-5 py-2.5 font-mono text-xs font-medium text-pill-text transition-opacity hover:opacity-85' />
                <a
                  href={`mailto:${studio.email}`}
                  className='font-mono text-xs text-fg-secondary transition-colors hover:text-coral'>
                  {studio.email}
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Micro footer — 1-color sora lockup from k4 */}
        <footer className='mx-auto w-full max-w-5xl px-4 pt-8 pb-12 sm:px-6'>
          <div className='flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center'>
            <WordmarkPrefix
              monochrome
              markSize={13}
              className='text-sm text-fg'
            />
            <div className='flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-fg-muted'>
              <span>
                {studio.location} · {studio.founded}
              </span>
              <a
                href={studio.github}
                target='_blank'
                rel='noreferrer'
                className='transition-colors hover:text-fg'>
                github
              </a>
              <a
                href={`mailto:${studio.email}`}
                className='transition-colors hover:text-coral'>
                {studio.email}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </ContactProvider>
  );
}
