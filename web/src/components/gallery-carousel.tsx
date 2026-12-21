'use client'

import Image from 'next/image'
import {useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent} from 'react'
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

/**
 * With 2+ photos the track holds three copies (before | real | after) so there is always a neighbor
 * on each side. Whenever scrolling settles on a copy, the track jumps (without animation) to the same
 * photo in the real set, so the loop never visibly ends.
 */
export function GalleryCarousel({slides, label}: {slides: CarouselSlide[]; label: string}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const count = slides.length
  const loop = count > 1
  const base = loop ? count : 0
  const total = loop ? count * 3 : count
  // `active` is the position in the rendered track (including copies); `current` is the real photo.
  const [active, setActive] = useState(0)
  const [animate, setAnimate] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const trackId = useId()
  const current = ((active % count) + count) % count

  // Where a programmatic scroll is headed, so quick repeated arrow presses each count.
  const targetRef = useRef<number | null>(null)

  const slideAt = (track: HTMLElement, position: number) => track.children[position] as HTMLElement | undefined

  const centerOn = useCallback(
    (position: number, instant = false) => {
      const track = trackRef.current
      const clamped = Math.max(0, Math.min(total - 1, position))
      const slide = track && slideAt(track, clamped)
      if (!track || !slide) return
      targetRef.current = clamped
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      track.scrollTo({
        left: slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2,
        behavior: instant || reduceMotion ? 'auto' : 'smooth',
      })
    },
    [total],
  )

  /** The copy of photo `index` closest to where the track is now, so navigation takes the short way. */
  const nearest = (index: number) => {
    if (!loop) return index
    return [index, index + count, index + 2 * count].reduce((best, p) =>
      Math.abs(p - active) < Math.abs(best - active) ? p : best,
    )
  }

  const step = (delta: number) => centerOn((targetRef.current ?? active) + delta)

  // Start on the real first photo (the server render shows position 0, which looks identical).
  useLayoutEffect(() => {
    const track = trackRef.current
    const slide = track && slideAt(track, base)
    if (track && slide) track.scrollLeft = slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2
    const timer = setTimeout(() => setAnimate(true), 100)
    return () => clearTimeout(timer)
  }, [base])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const positionNow = () => {
      const center = track.scrollLeft + track.clientWidth / 2
      const distances = Array.from(track.children as HTMLCollectionOf<HTMLElement>, (slide) =>
        Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center),
      )
      return distances.indexOf(Math.min(...distances))
    }

    const settle = () => {
      targetRef.current = null
      if (!loop) return
      const position = positionNow()
      if (position >= count && position < 2 * count) return
      const target = count + (position % count)
      const from = slideAt(track, position)
      const to = slideAt(track, target)
      if (!from || !to) return
      setAnimate(false)
      track.scrollLeft += to.offsetLeft - from.offsetLeft
      setActive(target)
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
    }

    const hasScrollEnd = 'onscrollend' in window
    let frame = 0
    let timer: ReturnType<typeof setTimeout> | undefined
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setActive(positionNow()))
      if (!hasScrollEnd) {
        clearTimeout(timer)
        timer = setTimeout(settle, 150)
      }
    }
    const onUserScroll = () => {
      targetRef.current = null
    }
    track.addEventListener('scroll', onScroll, {passive: true})
    track.addEventListener('touchstart', onUserScroll, {passive: true})
    track.addEventListener('wheel', onUserScroll, {passive: true})
    if (hasScrollEnd) track.addEventListener('scrollend', settle)
    return () => {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      track.removeEventListener('scroll', onScroll)
      track.removeEventListener('touchstart', onUserScroll)
      track.removeEventListener('wheel', onUserScroll)
      track.removeEventListener('scrollend', settle)
    }
  }, [count, loop])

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
      centerOn(activeRef.current, true)
    })
    observer.observe(track)
    return () => observer.disconnect()
  }, [centerOn])

  useEffect(() => {
    // Keep keyboard focus on the current photo's real (non-copy) button as the carousel moves.
    const track = trackRef.current
    const button = track && (slideAt(track, base + current)?.firstElementChild as HTMLElement | null | undefined)
    if (button && track.contains(document.activeElement) && document.activeElement !== button) {
      button.focus({preventScroll: true})
    }
  }, [base, current])

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || lightboxIndex !== null || !loop) return
    const keys: Record<string, () => void> = {
      ArrowLeft: () => step(-1),
      ArrowRight: () => step(1),
      Home: () => centerOn(nearest(0)),
      End: () => centerOn(nearest(count - 1)),
    }
    if (!(event.key in keys)) return
    event.preventDefault()
    keys[event.key]()
  }

  const arrowClass =
    'absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-card/95 text-navy shadow-md transition hover:bg-card max-sm:hidden'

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
          {Array.from({length: total}, (_, position) => {
            const index = position % count
            const slide = slides[index]
            const isCopy = loop && (position < count || position >= 2 * count)
            const isActive = position === active
            return (
              <div
                key={`${slide.key}-${position}`}
                role={isCopy ? undefined : 'group'}
                aria-roledescription={isCopy ? undefined : 'slide'}
                aria-label={isCopy ? undefined : `${index + 1} of ${count}`}
                aria-hidden={isCopy || undefined}
                className="w-full flex-none snap-center snap-always"
              >
                <button
                  type="button"
                  tabIndex={!isCopy && index === current ? 0 : -1}
                  aria-label={index === current ? `View larger: ${slide.alt}` : `Show photo ${index + 1}: ${slide.alt}`}
                  onClick={() => (isActive ? setLightboxIndex(index) : centerOn(position))}
                  className={`relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 ${
                    animate ? 'transition duration-300 ease-out motion-reduce:transition-none' : ''
                  } ${
                    isActive
                      ? 'cursor-zoom-in shadow-[0_1px_2px_rgba(30,58,86,0.08),0_18px_40px_-18px_rgba(30,58,86,0.45)]'
                      : `scale-[0.88] cursor-pointer opacity-55 hover:opacity-80 ${position < active ? 'origin-right' : 'origin-left'}`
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
                    priority={position === base}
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

        {loop && (
          <>
            <button
              type="button"
              aria-controls={trackId}
              aria-label="Previous photo"
              onClick={() => step(-1)}
              className={`${arrowClass} left-[calc(var(--peek)-1.375rem)]`}
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              aria-controls={trackId}
              aria-label="Next photo"
              onClick={() => step(1)}
              className={`${arrowClass} right-[calc(var(--peek)-1.375rem)]`}
            >
              <Chevron direction="right" />
            </button>
          </>
        )}
      </div>

      <div className="mx-auto flex min-h-11 w-[calc(100%-2*var(--peek))] flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="text-[0.95rem] text-muted" aria-live="polite">
          {slides[current]?.caption}
          <span className="sr-only">{` Photo ${current + 1} of ${count}`}</span>
        </p>
        {loop && (
          <div className="flex flex-wrap gap-1">
            {slides.map((slide, i) => (
              <button
                key={slide.key}
                type="button"
                aria-controls={trackId}
                aria-label={`Show photo ${i + 1} of ${count}`}
                aria-current={i === current ? 'true' : undefined}
                onClick={() => centerOn(nearest(i))}
                className="group grid h-7 w-7 place-items-center"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all ${i === current ? 'w-6 bg-navy' : 'w-2.5 bg-slate-300 group-hover:bg-slate'}`}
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
          if (lightboxIndex !== null) centerOn(nearest(lightboxIndex), true)
          setLightboxIndex(null)
        }}
      />
    </div>
  )
}
