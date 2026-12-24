import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  ClipboardCheck,
  Github,
  Moon,
  Sun,
  Menu,
  X,
  Copy,
  Check,
  Plus,
  Minus,
} from 'lucide-react'
import { profile, experience, achievements, projects, skills } from './content'
import { Waves, ProjectArt, Trophy } from './Art'
import './style.css'

const nav = [
  'About',
  'Experience',
  'Projects',
  'Achievements',
  'Contact',
]
function Link({ href, children, className = '', ...props }) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noreferrer"
      {...props}
    >
      {children} <ArrowUpRight />
    </a>
  )
}

function Header() {
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === 'dark',
  )
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef(null)
  const links = useRef(null)
  useEffect(() => {
    if (open) links.current.querySelector('a').focus()
  }, [open])
  function toggleTheme() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('ashish-theme', theme)
    } catch {}
    setDark(!dark)
  }
  useEffect(() => {
    const sections = nav.map((label) =>
      document.getElementById(label.toLowerCase()),
    )
    function update() {
      setScrolled(window.scrollY > 10)
      const last = sections
        .filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.3)
        .pop()
      setActive(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 3
          ? 'contact'
          : last?.id,
      )
    }
    function dismiss(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
      if (event.type === 'pointerdown' && !event.target.closest('header'))
        setOpen(false)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
    }
  }, [open])
  return (
    <header
      className={scrolled ? 'scrolled' : undefined}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false)
      }}
    >
      <div className="wrap header">
        <a
          className="logo"
          href="#home"
          aria-label="Ashish Biradar home"
          onClick={() => setOpen(false)}
        >
          AB<span>.</span>
        </a>
        <nav
          ref={links}
          id="links"
          className={open ? 'open' : ''}
          aria-label="Portfolio"
        >
          {nav.map((label) => (
            <a
              key={label}
              href={'#' + label.toLowerCase()}
              aria-current={
                active === label.toLowerCase() ? 'location' : undefined
              }
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            className="icon"
            aria-label={'Switch to ' + (dark ? 'light' : 'dark') + ' mode'}
            onClick={toggleTheme}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <Link className="resume" href={profile.resume}>
            Resume
          </Link>
          <button
            className="icon menu"
            ref={toggle}
            aria-controls="links"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home">
      <div className="hero">
        <div className="intro">
          <p className="status">{profile.availability}</p>
          <h1>
            {profile.name.split(' ')[0]}
            <br />
            {profile.name.split(' ')[1]}
            <span>.</span>
          </h1>
          <p className="role">Full-stack developer based in Pune, India.</p>
          <p className="lead">
            I build AI-powered software, scalable web applications, and developer tools focused on solving real-world problems.
          </p>
          <div className="cta">
            <a className="primary" href="#projects">
              View projects <ArrowDown />
            </a>
            <Link href={profile.github}>GitHub</Link>
          </div>
        </div>
        <div className="portrait">
          <Waves />
          <img
            alt={profile.name}
            src={profile.portrait}
            width="1254"
            height="1254"
            fetchPriority="high"
          />
        </div>
      </div>
      <div className="highlights">
        <a href="#experience">
          Street Up<small>Full Stack Developer Intern</small>
        </a>
        <a href="#projects">
          Selected work<small>Android, web &amp; AI tools</small>
        </a>
        <a href="#achievements">
          htmx <ArrowUpRight />
          <small>Merged pull request #4150</small>
        </a>
      </div>
    </section>
  )
}

function Experience() {
  const job = experience
  return (
    <section id="experience" className="section">
      <div className="exp-head" data-reveal="">
        <h2>
          Experience<span>.</span>
        </h2>
      </div>
      <div className="exp-grid">
        <div className="exp-role" data-reveal="">
          <h3>{job.company}</h3>
          <p className="exp-role-title">{job.role}</p>
          <p className="meta">
            <span className="meta-date">{job.dates}</span>
            <span className="meta-sep" aria-hidden="true">
              {' '}
              ·{' '}
            </span>
            <span>{job.location}</span>
          </p>
          <a
            className="cert-btn"
            href={job.certificate || ''}
            target={job.certificate ? '_blank' : undefined}
            rel={job.certificate ? 'noreferrer' : undefined}
            aria-disabled={!job.certificate || undefined}
            onClick={(e) => {
              if (!job.certificate) e.preventDefault()
            }}
          >
            View certificate <ArrowUpRight />
          </a>
        </div>
        <div className="exp-list">
          {job.items.map((item, i) => (
            <div
              className="exp-item"
              key={item.title}
              data-reveal=""
              style={{ '--d': i * 80 + 'ms' }}
            >
              {item.image ? (
                <img
                  className="exp-thumb"
                  src={item.image}
                  alt={item.title}
                  width="128"
                  height="128"
                  loading="lazy"
                />
              ) : (
                <div className="exp-thumb exp-icon" aria-hidden="true">
                  <ClipboardCheck />
                </div>
              )}
              <div className="exp-info">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
              {(item.live || item.repo) && (
                <div className="exp-links">
                  {item.live && (
                    <Link className="exp-link" href={item.live}>
                      Live site
                    </Link>
                  )}
                  {item.live && item.repo && (
                    <span className="exp-div" aria-hidden="true" />
                  )}
                  {item.repo && (
                    <a
                      className="exp-gh"
                      href={item.repo}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.title + ' GitHub repository'}
                    >
                      <Github />
                      <span className="exp-gh-text">
                        GitHub <ArrowUpRight />
                      </span>
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [all, setAll] = useState(false)
  const [selected, setSelected] = useState(null)
  const modal = useRef(null)
  useEffect(() => {
    if (selected) modal.current.showModal()
  }, [selected])
  return (
    <section id="projects" className="section">
      <h2 data-reveal="">
        Selected projects<span>.</span>
      </h2>
      <div className="projects">
        {projects.slice(0, 2).map((p, i) => (
          <article
            key={p.id}
            data-reveal=""
            style={{ '--d': i * 110 + 'ms' }}
          >
            <button
              className="project-button"
              onClick={() => setSelected(p)}
              aria-label={'Read about ' + p.name}
            >
              <ProjectArt id={p.id} />
              <span>
                {p.name}
                <ArrowUpRight />
              </span>
            </button>
            <p>{p.summary}</p>
            <div className="project-bottom">
              <button onClick={() => setSelected(p)}>
                Read more <Plus />
              </button>
              <Link href={p.repo}>View source</Link>
            </div>
          </article>
        ))}
      </div>
      <button
        className="more"
        data-reveal=""
        aria-controls="more-projects"
        aria-expanded={all}
        onClick={() => setAll(!all)}
      >
        {all ? 'Show fewer projects' : 'More projects'}{' '}
        {all ? <Minus /> : <Plus />}
      </button>
      <div hidden={!all} id="more-projects">
        {projects.slice(2).map((p, i) => (
          <button
            className="more-row"
            style={{ '--d': i * 70 + 'ms' }}
            onClick={() => setSelected(p)}
            key={p.id}
          >
            <b>{p.name}</b>
            <span>{p.summary}</span>
            <ArrowUpRight />
          </button>
        ))}
        <Link className="source" href={profile.github + '?tab=repositories'}>
          All GitHub repositories
        </Link>
      </div>
      <dialog
        ref={modal}
        aria-labelledby="project-title"
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close()
        }}
      >
        {selected && (
          <div className="detail">
            <button
              className="icon"
              aria-label="Close project"
              onClick={() => modal.current.close()}
            >
              <X />
            </button>
            <div className="category">{selected.type}</div>
            <h3 id="project-title">{selected.name}</h3>
            <div className="tools">{selected.tools.join('   /   ')}</div>
            {selected.details.map(([title, description]) => (
              <div key={title}>
                <h4>{title}</h4>
                <p>{description}</p>
              </div>
            ))}
            <Link className="primary" href={selected.repo}>
              View source
            </Link>
            {selected.demo && (
              <Link className="source" href={selected.demo}>
                Live demo
              </Link>
            )}
          </div>
        )}
      </dialog>
    </section>
  )
}

function Achievements() {
  return (
    <section id="achievements" className="section">
      <h2 data-reveal="">
        Achievements<span>.</span>
      </h2>
      <div className="awards">
        <div data-reveal="">
          <Trophy />
        </div>
        <div>
          {achievements.map((a, i) => (
            <Link
              key={a.title}
              className="award"
              href={a.href}
              data-reveal=""
              style={{ '--d': i * 70 + 'ms' }}
            >
              <div>
                <div className="category">{a.label}</div>
                <h3>{a.title}</h3>
                <p>{a.body}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section about">
      <div data-reveal="">
        <h2>
          About me<span>.</span>
        </h2>
        <p>
          I’m studying Computer Engineering at MIT Academy of Engineering in
          Alandi, Pune, and expect to graduate in 2028.
        </p>
        <p>
          Deploying a storefront on a Linux server got me interested in building
          reliable backends, clean APIs and responsive interfaces from end to
          end.
        </p>
        <Link className="source" href={profile.resume}>
          View résumé
        </Link>
      </div>
      <dl>
        {skills.map(([area, text], i) => (
          <div
            key={area}
            data-reveal=""
            style={{ '--d': i * 65 + 'ms' }}
          >
            <dt>{area}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Contact() {
  const [notice, setNotice] = useState('')
  const email = useRef(null)
  useEffect(() => {
    if (notice) {
      const id = setTimeout(() => setNotice(''), 3000)
      return () => clearTimeout(id)
    }
  }, [notice])
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setNotice('Email copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(email.current)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      let copied = false
      // Support local previews in browsers without clipboard access.
      try {
        copied = document.execCommand('copy')
      } catch {}
      if (copied) selection.removeAllRanges()
      setNotice(
        copied ? 'Email copied' : 'Email selected. Copy it from your browser.',
      )
    }
  }
  return (
    <footer id="contact">
      <Waves />
      <div className="wrap" data-reveal="">
        <h2>Get in touch.</h2>
        <div className="email">
          <a href={'mailto:' + profile.email}>
            <span ref={email}>{profile.email}</span>
            <ArrowUpRight />
          </a>
          <button
            className="icon"
            onClick={copy}
            aria-label="Copy email address"
          >
            {notice === 'Email copied' ? <Check /> : <Copy />}
          </button>
        </div>
        <div role="status">{notice}</div>
        <div className="foot">
          <Link href={profile.github}>GitHub</Link>
          <Link href={profile.linkedin}>LinkedIn</Link>
          <a href="#home">
            Back to top <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  )
}

function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const nodes = [...document.querySelectorAll('[data-reveal]')]
    const revealInView = () => {
      for (const el of nodes) {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) {
          el.classList.add('is-visible')
        }
      }
    }
    const revealHash = () => {
      const id = window.location.hash.slice(1)
      const target = id && document.getElementById(id)
      if (target) {
        if (target.hasAttribute('data-reveal')) {
          target.classList.add('is-visible')
        }
        target.querySelectorAll('[data-reveal]').forEach((el) => {
          el.classList.add('is-visible')
        })
      }
    }
    revealInView()
    revealHash()
    document.documentElement.classList.add('anim-ready')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((el) => el.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -30px 0px' },
    )
    for (const el of nodes) {
      if (!el.classList.contains('is-visible')) observer.observe(el)
    }
    window.addEventListener('hashchange', revealHash)
    return () => {
      observer.disconnect()
      window.removeEventListener('hashchange', revealHash)
    }
  }, [])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main className="wrap" id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Achievements />
      </main>
      <Contact />
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
