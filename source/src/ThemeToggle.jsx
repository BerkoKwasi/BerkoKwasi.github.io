import { useEffect, useState } from 'react'

const device = window.matchMedia('(prefers-color-scheme: dark)')

// A sliding switch: moon on the left for dark, sun on the right for light.
// Starts from the visitor's saved choice, or their device setting if they have none.
export default function ThemeToggle() {
  const [choice, setChoice] = useState(document.documentElement.dataset.mode)
  const [deviceDark, setDeviceDark] = useState(device.matches)
  const dark = choice ? choice === 'dark' : deviceDark

  useEffect(() => {
    const update = () => setDeviceDark(device.matches)
    device.addEventListener('change', update)
    return () => device.removeEventListener('change', update)
  }, [])

  function toggle() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.mode = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage is blocked: the switch still works for this visit
    }
    setChoice(next)
  }

  return (
    <button className="switch" type="button" role="switch" aria-label="Dark mode" aria-checked={dark} onClick={toggle}>
      <span className="track">
        <span className="knob" />
        <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>
        <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 1.5v3M12 19.5v3M2.9 6.75l2.6 1.5M18.5 15.75l2.6 1.5M2.9 17.25l2.6-1.5M18.5 8.25l2.6-1.5"/></svg>
      </span>
    </button>
  )
}
