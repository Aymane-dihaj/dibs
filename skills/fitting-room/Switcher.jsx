'use client'

// TEMPORARY: compares versions of one part of the page. Delete it once one is chosen.
//
//   <Switcher options={{ 'Fill in': <FillIn />, Clocks: <Clocks />, Pong: <Pong /> }} />
//
// Keys are the names on the buttons. The first option is the default.
// Comparing two parts of one page? Give each its own param: <Switcher param="hero" ... />
// Restyle with the project's own colours. Move it if it covers something (a chat button, a cookie bar).
import { useEffect, useState } from 'react'

export default function Switcher({ options, param = 'option' }) {
  const names = Object.keys(options)
  const [active, setActive] = useState(0)

  // Read after mounting, so the server and the browser render the same thing first.
  // Visitors always get the first option: the URL only works while you are building.
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return
    const i = Number(new URLSearchParams(location.search).get(param)) - 1
    if (names[i]) setActive(i)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [param])

  const pick = (i) => {
    setActive(i)
    const url = new URL(location.href)
    url.searchParams.set(param, i + 1)
    history.replaceState(history.state, '', url)
  }

  return (
    <>
      {/* The key restarts the option, so its entrance animation plays on every switch. */}
      <div key={active}>{options[names[active]]}</div>

      {process.env.NODE_ENV !== 'production' && (
        <div
          role="group"
          aria-label={`Compare versions: ${param}`}
          style={{ position: 'fixed', bottom: 16, left: '50%', transform: 'translateX(-50%)', zIndex: 9999, display: 'flex', gap: 4, maxWidth: 'calc(100vw - 24px)', overflowX: 'auto', padding: 4, borderRadius: 99, background: '#171717', border: '1px solid #444', font: '14px system-ui, sans-serif' }}
        >
          {names.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === active}
              onClick={() => pick(i)}
              style={{ flexShrink: 0, padding: '8px 14px', border: 0, borderRadius: 99, cursor: 'pointer', color: i === active ? '#111' : '#ddd', background: i === active ? '#fff' : 'transparent' }}
            >
              {i + 1}. {name}
            </button>
          ))}
        </div>
      )}
    </>
  )
}
