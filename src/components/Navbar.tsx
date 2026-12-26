"use client";

import { useState } from "react";
import { studio } from "@/data/studio";
import { WordmarkFootnote } from "./BrandMark";
import { SayHelloButton } from "./ContactContext";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className='sticky top-0 z-40 w-full bg-canvas/85 backdrop-blur-md'>
      <nav
        aria-label='primary'
        className='mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4 sm:px-6'>
        <a
          href='#top'
          aria-label='eim studio home'
          className='focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-coral'>
          <WordmarkFootnote variant='split' className='text-lg sm:text-[19px]' />
        </a>

        <div className='hidden items-center gap-7 md:flex'>
          {studio.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className='group inline-flex items-baseline gap-1.5 font-mono text-xs lowercase transition-colors'>
              <span className='text-coral'>{item.index}</span>
              <span className='text-fg-secondary transition-colors group-hover:text-fg'>
                {item.label}
              </span>
            </a>
          ))}

          <div className='ml-1 flex items-center gap-2.5'>
            <ThemeToggle />
            <SayHelloButton className='rounded-full bg-pill px-4 py-1.5 font-mono text-xs font-medium text-pill-text transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral' />
          </div>
        </div>

        <div className='flex items-center gap-2 md:hidden'>
          <ThemeToggle />
          <SayHelloButton className='rounded-full bg-pill px-3.5 py-1.5 font-mono text-xs font-medium text-pill-text' />
          <button
            type='button'
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label='toggle navigation menu'
            className='inline-flex h-8 w-8 items-center justify-center rounded-full border border-line font-mono text-xs text-fg-muted hover:text-fg cursor-pointer'>
            {menuOpen ? "×" : "="}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className='bg-canvas px-4 py-4 md:hidden'>
          <div className='mx-auto flex max-w-5xl flex-col gap-3'>
            {studio.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className='inline-flex items-baseline gap-2 py-1 font-mono text-sm lowercase'>
                <span className='text-coral'>{item.index}</span>
                <span className='text-fg'>{item.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
