import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { Service } from '../content'

const EDGE = 12
const HEADER = 73

// "More details" on a service card. The tip opens on mouse hover, and on click,
// tap or Enter for touch and keyboard users.
export function ServiceTip({ service }: { service: Service }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const id = useId()

  // Keep the tip inside the window: above or below the button, whichever has
  // room, and shifted sideways next to the screen edge.
  useLayoutEffect(() => {
    if (!open || !root.current || !panel.current) return
    const anchor = root.current.getBoundingClientRect()
    const { offsetWidth: width, offsetHeight: height } = panel.current
    const below = window.innerHeight - anchor.bottom
    const above = anchor.top - HEADER
    panel.current.dataset.side =
      below >= height + EDGE || below >= above ? 'below' : 'above'

    const centre = anchor.left + anchor.width / 2
    const max = document.documentElement.clientWidth - width - EDGE
    const left = Math.max(EDGE, Math.min(centre - width / 2, max))
    panel.current.style.left = `${left - anchor.left}px`
    panel.current.style.setProperty('--arrow', `${centre - left}px`)
  }, [open])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div
      ref={root}
      className="tip"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
          setOpen(false)
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={`More details: ${service.title}`}
        onClick={(e) => {
          // A mouse has already opened the tip by hovering.
          const mouse = (e.nativeEvent as PointerEvent).pointerType === 'mouse'
          setOpen(mouse || !open)
        }}
      >
        More details
      </button>
      {open && (
        <div ref={panel} id={id} className="tip-panel">
          <h4>Useful when</h4>
          <ul className="ticks">
            {service.usefulWhen.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <h4>Good to know</h4>
          <p>{service.goodToKnow}</p>
          <a href={`/contact/?service=${service.id}`}>Ask about this service</a>
        </div>
      )}
    </div>
  )
}
