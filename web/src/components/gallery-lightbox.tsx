'use client'

import Image from 'next/image'
import {useEffect, useRef, type KeyboardEvent, type TouchEvent} from 'react'
import type {CarouselSlide} from './gallery-carousel'
import {sanityImageLoader} from './sanity-image-loader'

type GalleryLightboxProps = {
  slides: CarouselSlide[]
  /** Index of the open photo, or `null` when the lightbox is closed. */
  index: number | null
  onIndexChange: (index: number) => void
  onClose: () => void
}

const SWIPE_DISTANCE = 50

const iconButton =
  'grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20'

export function GalleryLightbox({slides, index, onIndexChange, onClose}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStartX = useRef<number | null>(null)
  const open = index !== null
  const count = slides.length
  const slide = open ? slides[index] : null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (open && !dialog.open) {
      // A modal <dialog> makes the rest of the page inert (focus trap) and closes on Esc.
      dialog.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Navigation wraps around: after the last photo comes the first, and before the first comes the last.
  const go = (next: number) => {
    if (count > 1) onIndexChange(((next % count) + count) % count)
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (index === null) return
    const keys: Record<string, number> = {ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: count - 1}
    if (!(event.key in keys)) return
    event.preventDefault()
    go(keys[event.key])
  }

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null
  }
  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStartX.current
    touchStartX.current = null
    const end = event.changedTouches[0]?.clientX
    if (start === null || end === undefined || index === null) return
    const dx = end - start
    if (Math.abs(dx) >= SWIPE_DISTANCE) go(dx < 0 ? index + 1 : index - 1)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onClose={() => {
        document.documentElement.style.overflow = ''
        onClose()
      }}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialogRef.current?.close()
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#0c1a29]/65 p-0 text-white backdrop-blur-sm backdrop:bg-transparent"
    >
      {slide && index !== null && (
        <div className="flex h-full flex-col" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <div className="flex items-center justify-between gap-4 px-4 pt-4 sm:px-6">
            <p className="text-[0.95rem] font-semibold tracking-[0.08em] text-white/85" aria-live="polite">
              {index + 1} / {count}
              <span className="sr-only">{slide.caption ? `: ${slide.caption}` : `: ${slide.alt}`}</span>
            </p>
            <button type="button" autoFocus onClick={() => dialogRef.current?.close()} aria-label="Close photo viewer" className={iconButton}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 py-4 sm:px-20">
            <div className="relative h-full w-full" onClick={(event) => event.target === event.currentTarget && dialogRef.current?.close()}>
              <Image
                key={slide.key}
                loader={sanityImageLoader}
                src={slide.full}
                alt={slide.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            {count > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => go(index - 1)}
                  className={`${iconButton} absolute top-1/2 left-3 -translate-y-1/2 max-sm:hidden sm:left-5`}
                >
                  <Chevron direction="left" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => go(index + 1)}
                  className={`${iconButton} absolute top-1/2 right-3 -translate-y-1/2 max-sm:hidden sm:right-5`}
                >
                  <Chevron direction="right" />
                </button>
              </>
            )}
          </div>

          <div className="flex min-h-16 items-center justify-center gap-4 px-4 pb-5 text-center">
            {count > 1 && (
              <button type="button" aria-label="Previous photo" onClick={() => go(index - 1)} className={`${iconButton} sm:hidden`}>
                <Chevron direction="left" />
              </button>
            )}
            <p className="max-w-[60ch] text-[0.98rem] text-white/85">{slide.caption}</p>
            {count > 1 && (
              <button type="button" aria-label="Next photo" onClick={() => go(index + 1)} className={`${iconButton} sm:hidden`}>
                <Chevron direction="right" />
              </button>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

export function Chevron({direction}: {direction: 'left' | 'right'}) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.25">
      <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
