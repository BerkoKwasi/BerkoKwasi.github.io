import { useEffect, useState } from 'react'

const device = window.matchMedia('(prefers-color-scheme: dark)')

const deviceMode = () => (device.matches ? 'dark' : 'light')

// A sliding switch: moon on the left for dark, sun on the right for light.
// It follows the device's mode. Pressing it changes the page for this visit only.
export default function ThemeToggle() {
  const [mode, setMode] = useState(document.documentElement.dataset.mode ?? deviceMode())
  const dark = mode === 'dark'

  function change(next) {
    document.documentElement.dataset.mode = next
    setMode(next)
  }

  useEffect(() => {
    const update = () => change(deviceMode())
    device.addEventListener('change', update)
    return () => device.removeEventListener('change', update)
  }, [])

  return (
    <button className="switch" type="button" role="switch" aria-label="Dark mode" aria-checked={dark} onClick={() => change(dark ? 'light' : 'dark')}>
      <span className="track">
        <span className="knob" />
        <svg className="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>
        <svg className="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 1.5v3M12 19.5v3M2.9 6.75l2.6 1.5M18.5 15.75l2.6 1.5M2.9 17.25l2.6-1.5M18.5 8.25l2.6-1.5"/></svg>
      </span>
    </button>
  )
}
