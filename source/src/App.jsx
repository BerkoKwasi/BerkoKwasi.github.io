import { useEffect, useRef } from 'react'
import { playIntro } from './intro.js'
import { showModel } from './showModel.js'
import ThemeToggle from './ThemeToggle.jsx'
import { profile, work, contact } from './content.js'

function Intro() {
  return (
    <>
      <h1>{profile.name}</h1>
      <small>{profile.location}</small>
      <div className="about-box">
        <p className="intro">{profile.intro}</p>
        <div className="links">
          <details>
            <summary>About</summary>
            <p>{profile.about}</p>
          </details>
          <span className="soft">
            {profile.resume ? <a href={profile.resume}>Résumé (PDF)</a> : 'Résumé (coming soon)'}
          </span>
        </div>
      </div>
    </>
  )
}

const loadModels = () => import('./models.js')

function WorkRow({ year, title, tag, link, model }) {
  const row = useRef(null)
  const host = useRef(null)

  useEffect(() => {
    if (model) return showModel(row.current, host.current, model, loadModels)
  }, [model])

  return (
    <li ref={row}>
      <span className="soft">{year}</span>
      <span>{link ? <a href={link}>{title}</a> : title}</span>
      <span className="soft">{tag}</span>
      {model && <span className="model" ref={host} aria-hidden="true" />}
    </li>
  )
}

function Work() {
  return (
    <section className="work">
      <h2 className="soft">Recent work</h2>
      <ul>
        {work.map((item) => (
          <WorkRow key={item.tag} {...item} />
        ))}
      </ul>
    </section>
  )
}

// A contact line says "coming soon" until its details are filled in in content.js
function Contact() {
  const { linkedin, email } = contact
  return (
    <section className="contact">
      <h2>/contact</h2>
      <p>
        LinkedIn{' '}
        <span className="soft">
          {linkedin.link ? <a href={linkedin.link}>{linkedin.label}</a> : 'coming soon'}
        </span>
      </p>
      <p>
        Email{' '}
        <span className="soft">
          {email ? <a href={`mailto:${email}`}>{email}</a> : 'coming soon'}
        </span>
      </p>
      <small>Last updated {profile.updated}</small>
    </section>
  )
}

export default function App() {
  const page = useRef(null)
  useEffect(() => playIntro(page.current), [])

  return (
    <main className="page" ref={page}>
      <ThemeToggle />
      <Intro />
      <Work />
      <Contact />
    </main>
  )
}
