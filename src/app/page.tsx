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

        <main className='mx-auto flex w-full max-w-5xl flex-1 flex-col gap-24 px-4 pt-8 pb-24 sm:gap-32 sm:px-6 sm:pt-12'>
          {/* Hero — anchored to k4 real-world preview */}
          <section aria-label='introduction'>
            <div className='relative overflow-hidden rounded-3xl border border-line bg-elevated p-7 sm:p-12 md:p-14'>
              {/* Top metadata bar */}
              <div className='flex items-center justify-between gap-4'>
                <WordmarkPrefix markSize={14} className='text-sm text-fg' />
                <span className='font-mono text-xs text-fg-muted'>
                  {studio.location} · {studio.founded}
                </span>
              </div>

              {/* Headline & subcopy */}
              <div className='mt-14 max-w-2xl sm:mt-20'>
                <h1 className='font-display text-4xl leading-[1.06] font-bold tracking-[-0.035em] text-fg lowercase sm:text-5xl md:text-[56px]'>
                  {studio.hero.headlineLine1}
                  <br />
                  {studio.hero.headlineLine2}
                </h1>
                <p className='mt-6 max-w-xl text-base leading-relaxed text-fg-secondary sm:text-lg'>
                  {studio.hero.description}
                </p>

                <div className='mt-9 flex flex-wrap items-center gap-3'>
                  <SayHelloButton className='inline-flex items-center rounded-full bg-pill px-5 py-2.5 font-mono text-xs font-medium text-pill-text transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral' />
                  <a
                    href='#work'
                    className='inline-flex items-center gap-1.5 rounded-full border border-line px-5 py-2.5 font-mono text-xs text-fg-secondary transition-colors hover:border-line-strong hover:text-fg'>
                    selected work
                    <span aria-hidden='true' className='text-coral'>
                      ↓
                    </span>
                  </a>
                </div>
              </div>

              {/* Bottom spec bar */}
              <div className='mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 sm:mt-24'>
                <div className='inline-flex items-center gap-2 font-mono text-xs text-fg-muted'>
                  <Mark size={11} className='shrink-0 text-coral' />
                  <span>{studio.hero.metaLeft}</span>
                </div>
                <a
                  href={`mailto:${studio.email}`}
                  className='inline-flex items-center gap-1 font-mono text-xs text-coral transition-colors hover:text-coral-deep'>
                  {studio.domain}
                  <span aria-hidden='true'>↗</span>
                </a>
              </div>
            </div>
          </section>

          {/* 01 work */}
          <section id='work' className='scroll-mt-28'>
            <div className='flex flex-col justify-between gap-3 border-b border-line pb-5 sm:flex-row sm:items-end'>
              <div>
                <p className='font-mono text-xs lowercase'>
                  <span className='text-coral'>01</span>{" "}
                  <span className='text-fg-muted'>/ selected work</span>
                </p>
                <h2 className='mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-fg lowercase sm:text-3xl'>
                  products &amp; systems
                </h2>
              </div>
              <p className='font-mono text-xs text-fg-muted'>
                {String(studio.work.length).padStart(2, "0")} featured engagements
              </p>
            </div>

            <div className='mt-6 grid gap-4'>
              {studio.work.map((project) => (
                <article
                  key={project.id}
                  className='group rounded-2xl border border-line bg-elevated/60 p-6 transition-colors hover:border-line-strong hover:bg-elevated sm:p-7'>
                  <div className='flex flex-col justify-between gap-4 md:flex-row md:items-start'>
                    <div className='max-w-2xl'>
                      <div className='flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-fg-muted'>
                        <span className='text-coral'>{project.index}</span>
                        <span>{project.category}</span>
                        <span>·</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className='mt-3 font-display text-xl font-semibold tracking-[-0.025em] text-fg lowercase sm:text-2xl'>
                        {project.title}
                      </h3>

                      <p className='mt-2.5 text-sm leading-relaxed text-fg-secondary sm:text-[15px]'>
                        {project.summary}
                      </p>

                      {(project.href || project.repoUrl) && (
                        <div className='mt-4 flex flex-wrap items-center gap-4 font-mono text-xs'>
                          {project.href && (
                            <a
                              href={project.href}
                              target='_blank'
                              rel='noreferrer'
                              className='inline-flex items-center gap-1 text-coral transition-colors hover:text-coral-deep'>
                              live
                              <span aria-hidden='true'>↗</span>
                            </a>
                          )}
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target='_blank'
                              rel='noreferrer'
                              className='inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg'>
                              github
                              <span aria-hidden='true'>↗</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>

                    <div className='flex shrink-0 flex-col items-start gap-3 md:items-end'>
                      <span className='font-mono text-[11px] text-fg-muted'>
                        {project.metrics}
                      </span>
                      <div className='flex flex-wrap gap-1.5 md:justify-end'>
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className='rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-fg-secondary'>
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* 02 labs */}
          <section id='labs' className='scroll-mt-28'>
            <div className='flex flex-col justify-between gap-3 border-b border-line pb-5 sm:flex-row sm:items-end'>
              <div>
                <p className='font-mono text-xs lowercase'>
                  <span className='text-coral'>02</span>{" "}
                  <span className='text-fg-muted'>/ labs</span>
                </p>
                <h2 className='mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-fg lowercase sm:text-3xl'>
                  small tools &amp; experiments
                </h2>
              </div>
              <a
                href={studio.github}
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-1 font-mono text-xs text-fg-secondary transition-colors hover:text-coral'>
                github.com/eim-studio
                <span aria-hidden='true'>↗</span>
              </a>
            </div>

            <div className='mt-6 grid gap-4 sm:grid-cols-2'>
              {studio.labs.map((lab) => (
                <a
                  key={lab.id}
                  href={lab.href ?? studio.github}
                  target='_blank'
                  rel='noreferrer'
                  className='group flex flex-col justify-between rounded-2xl border border-line bg-elevated/60 p-6 transition-colors hover:border-line-strong hover:bg-elevated'>
                  <div>
                    <div className='flex items-center justify-between gap-3'>
                      <h3 className='font-display text-lg font-semibold tracking-[-0.02em] text-fg lowercase transition-colors group-hover:text-coral'>
                        {lab.title}
                      </h3>
                      <span
                        className={
                          lab.status === "shipped"
                            ? "rounded-full bg-coral-tint px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink"
                            : "rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-fg-muted"
                        }>
                        {lab.status}
                      </span>
                    </div>

                    <p className='mt-3 text-sm leading-relaxed text-fg-secondary'>
                      {lab.summary}
                    </p>
                  </div>

                  <div className='mt-5 flex items-center justify-between border-t border-line pt-3.5 font-mono text-[11px] text-fg-muted'>
                    <span>{lab.tech}</span>
                    <span
                      aria-hidden='true'
                      className='transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-coral'>
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* 03 about */}
          <section id='about' className='scroll-mt-28'>
            <div className='border-b border-line pb-5'>
              <p className='font-mono text-xs lowercase'>
                <span className='text-coral'>03</span>{" "}
                <span className='text-fg-muted'>/ about</span>
              </p>
              <h2 className='mt-2 font-display text-2xl font-bold tracking-[-0.03em] text-fg lowercase sm:text-3xl'>
                how we work
              </h2>
            </div>

            <div className='mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12'>
              <div className='lg:col-span-6'>
                <p className='font-display text-xl leading-snug font-semibold tracking-[-0.02em] text-fg lowercase'>
                  {studio.about.lead}
                </p>
                <p className='mt-4 text-sm leading-relaxed text-fg-secondary sm:text-[15px]'>
                  {studio.about.body}
                </p>

                <div className='mt-7 flex flex-wrap gap-2'>
                  {studio.about.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className='rounded-full border border-line bg-elevated px-3 py-1 font-mono text-xs text-fg-secondary'>
                      {cap}
                    </span>
                  ))}
                </div>

                <div className='mt-8 flex flex-wrap items-center gap-4'>
                  <CapsuleBadge
                    tone='coral-tint'
                    label={studio.availability}
                  />
                </div>
              </div>

              <div className='space-y-4 lg:col-span-6'>
                {studio.about.principles.map((p) => (
                  <div
                    key={p.index}
                    className='rounded-2xl border border-line bg-elevated/60 p-5'>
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

          {/* Closing CTA band */}
          <section aria-label='contact call to action'>
            <div className='flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-elevated p-7 sm:flex-row sm:items-center sm:p-10'>
              <div>
                <StudioSeal />
                <p className='mt-4 max-w-md text-sm leading-relaxed text-fg-secondary'>
                  have a focused product, tool, or interface you want built with
                  care? let&apos;s talk.
                </p>
              </div>
              <div className='flex flex-wrap items-center gap-3'>
                <SayHelloButton className='rounded-full bg-pill px-5 py-2.5 font-mono text-xs font-medium text-pill-text transition-opacity hover:opacity-85' />
                <a
                  href={`mailto:${studio.email}`}
                  className='rounded-full border border-line px-4 py-2.5 font-mono text-xs text-fg-secondary transition-colors hover:border-line-strong hover:text-fg'>
                  {studio.email}
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Micro footer — 1-color sora lockup from k4 */}
        <footer className='mx-auto w-full max-w-5xl px-4 pb-10 sm:px-6'>
          <div className='flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center'>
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
