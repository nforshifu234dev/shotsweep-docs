'use client'

import { useEffect, useRef, useState } from 'react'
import { ecosystemLinks } from '../../lib/footer-links.js'

export function EcosystemMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return

    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }

    function handleKey(e) {
      if (e.key === 'Escape') {
        setOpen(false)
        ref.current?.querySelector('button')?.focus()
      }
    }

    document.addEventListener('mousedown', handleClick)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [open])

  return (
    <div className="land-nav-ecosystem" ref={ref}>
      <button
        type="button"
        className="land-nav-ecosystem-btn"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        Ecosystem <span className={open ? 'is-open' : undefined} aria-hidden="true">▾</span>
      </button>

      {open && (
        <div className="land-nav-ecosystem-panel">
          {ecosystemLinks.map(l =>
            l.current ? (
              <a key={l.label} href={l.href} aria-current="true" onClick={() => setOpen(false)}>
                {l.label} (you are here)
              </a>
            ) : (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                {l.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )
          )}
        </div>
      )}
    </div>
  )
}