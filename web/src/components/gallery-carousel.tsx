'use client'

import Image from 'next/image'
import {useCallback, useEffect, useId, useRef, useState, type KeyboardEvent} from 'react'
import {Chevron, GalleryLightbox} from './gallery-lightbox'
import {sanityImageLoader} from './sanity-image-loader'

export type CarouselSlide = {
  key: string
  /** `cover` fills the 4:3 frame (cropped around the hotspot); `contain` shows the whole photo. */
  fit: 'cover' | 'contain'
  /** Sanity CDN URL sized to the 4:3 frame. */
  src: string
  /** Uncropped Sanity CDN URL for the full-screen viewer. */
  full: string
  alt: string
  caption?: string | null
  lqip?: string | null
}

export function GalleryCarousel({slides, label}: {slides: CarouselSlide[]; label: string}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const trackId = useId()
  const count = slides.length

  const goTo = useCallback(
    (index: number, instant = false) => {
      const track = trackRef.current
      const target = Math.max(0, Math.min(count - 1, index))
      const slide = track?.children[target] as HTMLElement | undefined
      if (!track || !slide) return
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      track.scrollTo({
        left: slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2,
        behavior: instant || reduceMotion ? 'auto' : 'smooth',
      })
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
        const center = track.scrollLeft + track.clientWidth / 2
        const distances = Array.from(track.children as HTMLCollectionOf<HTMLElement>, (slide) =>
          Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center),
        )
        setActive(distances.indexOf(Math.min(...distances)))
      })
    }
    track.addEventListener('scroll', onScroll, {passive: true})
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Re-center the current photo when the carousel is resized (window resize, phone rotation).
  const activeRef = useRef(active)
  useEffect(() => {
    activeRef.current = active
  }, [active])
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let width = track.clientWidth
    const observer = new ResizeObserver(() => {
      if (track.clientWidth === width) return
      width = track.clientWidth
      goTo(activeRef.current, true)
    })
    observer.observe(track)
    return () => observer.disconnect()
  }, [goTo])

  useEffect(() => {
    // Keep keyboard focus on the centered photo as the carousel moves.
    const track = trackRef.current
    const button = track?.children[active]?.firstElementChild as HTMLElement | null | undefined
    if (button && track?.contains(document.activeElement) && document.activeElement !== button) {
      button.focus({preventScroll: true})
    }
  }, [active])

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || lightboxIndex !== null) return
    const keys: Record<string, number> = {ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: count - 1}
    if (!(event.key in keys)) return
    event.preventDefault()
    goTo(keys[event.key])
  }

  const current = slides[Math.min(active, count - 1)]
  const arrowClass =
    'absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-card/95 text-navy shadow-md transition hover:bg-card aria-disabled:cursor-default aria-disabled:opacity-40 max-sm:hidden'

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      // --peek is the space on each side of the centered photo where the neighbors show.
      className="[--peek:10%] sm:[--peek:15%] lg:[--peek:max(20%,calc((100%-900px)/2))]"
    >
      <div className="relative">
        <div
          ref={trackRef}
          id={trackId}
          className="flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-(--peek) py-5 [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden"
        >
          {slides.map((slide, i) => {
            const isActive = i === active
            return (
              <div
                key={slide.key}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                className="w-full flex-none snap-center snap-always"
              >
                <button
                  type="button"
                  tabIndex={isActive ? 0 : -1}
                  aria-label={isActive ? `View larger: ${slide.alt}` : `Show photo ${i + 1}: ${slide.alt}`}
                  onClick={() => (isActive ? setLightboxIndex(i) : goTo(i))}
                  className={`relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 transition duration-300 ease-out motion-reduce:transition-none ${
                    isActive
                      ? 'cursor-zoom-in shadow-[0_1px_2px_rgba(30,58,86,0.08),0_18px_40px_-18px_rgba(30,58,86,0.45)]'
                      : `scale-[0.88] cursor-pointer opacity-55 hover:opacity-80 ${i < active ? 'origin-right' : 'origin-left'}`
                  }`}
                >
                  {slide.fit === 'contain' && slide.lqip && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 scale-110 bg-cover bg-center opacity-70 blur-xl"
                      style={{backgroundImage: `url(${slide.lqip})`}}
                    />
                  )}
                  <Image
                    loader={sanityImageLoader}
                    src={slide.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) min(60vw, 900px), (min-width: 640px) 70vw, 80vw"
                    className={slide.fit === 'contain' ? 'object-contain' : 'object-cover'}
                    placeholder={slide.lqip && slide.fit === 'cover' ? 'blur' : 'empty'}
                    blurDataURL={slide.lqip ?? undefined}
                    priority={i === 0}
                  />
                  {isActive && (
                    <span
                      className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-full bg-card/90 text-navy shadow"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
                        <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
                      </svg>
                    </span>
                  )}
                </button>
              </div>
            )
          })}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              aria-controls={trackId}
              aria-label="Previous photo"
              onClick={() => goTo(active - 1)}
              aria-disabled={active === 0}
              className={`${arrowClass} left-[calc(var(--peek)-1.375rem)]`}
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              aria-controls={trackId}
              aria-label="Next photo"
              onClick={() => goTo(active + 1)}
              aria-disabled={active >= count - 1}
              className={`${arrowClass} right-[calc(var(--peek)-1.375rem)]`}
            >
              <Chevron direction="right" />
            </button>
          </>
        )}
      </div>

      <div className="mx-auto flex min-h-11 w-[calc(100%-2*var(--peek))] flex-wrap items-center justify-between gap-x-6 gap-y-2">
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

      <GalleryLightbox
        slides={slides}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => {
          if (lightboxIndex !== null) goTo(lightboxIndex, true)
          setLightboxIndex(null)
        }}
      />
    </div>
  )
}
