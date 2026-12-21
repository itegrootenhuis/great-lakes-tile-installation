'use client'

import Image, {type ImageLoader} from 'next/image'
import {useCallback, useEffect, useId, useRef, useState, type KeyboardEvent} from 'react'

export type CarouselSlide = {
  key: string
  /** Sanity CDN URL already cropped to the 3:2 frame (hotspot applied); the loader only sets the size. */
  src: string
  alt: string
  caption?: string | null
  lqip?: string | null
}

const ASPECT = 2 / 3

const sanityLoader: ImageLoader = ({src, width, quality}) => {
  const url = new URL(src, 'http://localhost')
  url.searchParams.set('w', String(width))
  url.searchParams.set('h', String(Math.round(width * ASPECT)))
  url.searchParams.set('q', String(quality ?? 75))
  url.searchParams.set('auto', 'format')
  return src.startsWith('/') ? `${url.pathname}${url.search}` : url.toString()
}

function Chevron({direction}: {direction: 'left' | 'right'}) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.25">
      <path d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function GalleryCarousel({slides, label}: {slides: CarouselSlide[]; label: string}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const trackId = useId()
  const count = slides.length

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current
      const target = Math.max(0, Math.min(count - 1, index))
      const slide = track?.children[target] as HTMLElement | undefined
      if (!track || !slide) return
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      track.scrollTo({left: slide.offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth'})
    },
    [count],
  )

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setActive(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)))
      })
    }
    track.addEventListener('scroll', onScroll, {passive: true})
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('scroll', onScroll)
    }
  }, [])

  const onKeyDown = (event: KeyboardEvent) => {
    const keys: Record<string, number> = {ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: count - 1}
    if (!(event.key in keys)) return
    event.preventDefault()
    goTo(keys[event.key])
  }

  const current = slides[Math.min(active, count - 1)]

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown} className="mx-auto max-w-[960px]">
      <div className="relative">
        <div
          ref={trackRef}
          id={trackId}
          tabIndex={0}
          aria-label={count > 1 ? `${label}. Use the left and right arrow keys to browse photos.` : label}
          className="relative flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-2xl bg-slate-100 shadow-[0_1px_2px_rgba(30,58,86,0.08),0_18px_40px_-18px_rgba(30,58,86,0.35)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, i) => (
            <figure
              key={slide.key}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              className="relative m-0 aspect-[3/2] w-full flex-none snap-start snap-always"
            >
              <Image
                loader={sanityLoader}
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(min-width: 1040px) 960px, calc(100vw - 2.5rem)"
                className="object-cover"
                placeholder={slide.lqip ? 'blur' : 'empty'}
                blurDataURL={slide.lqip ?? undefined}
                priority={i === 0}
              />
            </figure>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              aria-controls={trackId}
              aria-label="Previous photo"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              className="absolute top-1/2 left-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-navy shadow-md transition hover:bg-card disabled:pointer-events-none disabled:opacity-0 sm:left-4"
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              aria-controls={trackId}
              aria-label="Next photo"
              onClick={() => goTo(active + 1)}
              disabled={active >= count - 1}
              className="absolute top-1/2 right-3 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-navy shadow-md transition hover:bg-card disabled:pointer-events-none disabled:opacity-0 sm:right-4"
            >
              <Chevron direction="right" />
            </button>
          </>
        )}
      </div>

      <div className="mt-4 flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="text-[0.95rem] text-muted" aria-live="polite">
          {current?.caption}
          <span className="sr-only">{` Photo ${Math.min(active, count - 1) + 1} of ${count}`}</span>
        </p>
        {count > 1 && (
          <div className="flex flex-wrap gap-1">
            {slides.map((slide, i) => (
              <button
                key={slide.key}
                type="button"
                aria-controls={trackId}
                aria-label={`Show photo ${i + 1} of ${count}`}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => goTo(i)}
                className="group grid h-7 w-7 place-items-center"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all ${i === active ? 'w-6 bg-navy' : 'w-2.5 bg-slate-300 group-hover:bg-slate'}`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
