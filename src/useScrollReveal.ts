import { useLayoutEffect } from 'react'

// The parts of a page that rise into place. Lists move item by item, so cards
// in a row follow one another.
const PARTS = [
  '.band > .wrap:not(.split) > :not(ul, ol, dl, .split)',
  '.band > .wrap:not(.split) > :is(ul, ol, dl, .split) > *',
  '.band:not(.contact) > .split > :not(ul)',
  '.band > .split > ul > li',
  '.contact > .wrap',
  '.service-details > section',
  '.faq-groups > section',
  '.cta-row',
].join(',')

// Content below the window stays hidden until the visitor scrolls to it, then
// rises from below, once. Anything on screen when the page opens is left alone.
export function useScrollReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const waiting = [
      ...document.querySelectorAll<HTMLElement>(`main :is(${PARTS})`),
    ].filter((part) => part.getBoundingClientRect().top > window.innerHeight * 0.9)

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, index) => {
            observer.unobserve(target)
            target.removeAttribute('data-waiting')
            target.animate(
              [
                { opacity: 0, translate: '0 56px' },
                { opacity: 1, translate: '0 0' },
              ],
              {
                duration: 700,
                delay: Math.min(index, 5) * 90,
                easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
                fill: 'backwards',
              },
            )
          })
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    for (const part of waiting) {
      part.setAttribute('data-waiting', '')
      observer.observe(part)
    }
    return () => {
      observer.disconnect()
      for (const part of waiting) part.removeAttribute('data-waiting')
    }
  }, [])
}
