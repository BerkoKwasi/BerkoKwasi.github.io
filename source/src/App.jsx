import { useEffect, useRef } from 'react'
import { playIntro } from './intro.js'
import { playGhost } from './ghost.js'
import { showModel } from './showModel.js'
import ThemeToggle from './ThemeToggle.jsx'
import { profile, work, skills, contact } from './content.js'

function Intro() {
  return (
    <>
      <h1>{profile.name}</h1>
      <small>{profile.location}</small>
      <p className="intro">{profile.intro}</p>
      <div className="links">
        <details>
          <summary>/about</summary>
          <p>{profile.about}</p>
        </details>
        <span className="soft">
          {profile.resume ? <a href={profile.resume}>/résumé (PDF)</a> : '/résumé (coming soon)'}
        </span>
      </div>
    </>
  )
}

const loadModels = () => import('./models.js')

function WorkRow({ year, shortYear, title, tag, link, model }) {
  const row = useRef(null)
  const host = useRef(null)

  useEffect(() => {
    if (model) return showModel(row.current, host.current, model, loadModels)
  }, [model])

  return (
    <li ref={row}>
      <span className="soft">
        <span className="wide">{year}</span>
        <span className="narrow">{shortYear ?? year}</span>
      </span>
      <span>{link ? <a href={link}>{title}</a> : title}</span>
      <span className="soft">{tag}</span>
      <svg className="trace" aria-hidden="true"><rect pathLength="1" /></svg>
      {model && <span className="model" ref={host} aria-hidden="true" />}
    </li>
  )
}

function Work() {
  return (
    <section className="work">
      <h2 className="soft">/recent-work</h2>
      <ul>
        {work.map((item) => (
          <WorkRow key={item.tag} {...item} />
        ))}
      </ul>
    </section>
  )
}

// The list is repeated so the line never runs out. Screen readers get it once.
function Skills() {
  return (
    <section className="skills">
      <h2 className="soft">/skills</h2>
      <div className="strip soft">
        <div>
          {[0, 1, 2, 3].map((copy) => (
            <p key={copy} aria-hidden={copy > 0 || undefined}>
              {skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </p>
          ))}
        </div>
      </div>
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
  useEffect(() => playGhost(page.current.querySelector('.switch'), page.current.querySelector('.intro'), page.current.querySelector('.skills h2')), [])

  return (
    <main className="page" ref={page}>
      <ThemeToggle />
      <Intro />
      <Work />
      <Skills />
      <Contact />
    </main>
  )
}
