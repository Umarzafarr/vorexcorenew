import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring, useTransform, useMotionValue, useReducedMotion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { ArrowRight, ArrowUpRight, Menu, X, Check } from 'lucide-react'
import { NAV, HOT, SERVICES, TECH, FILTERS, PROJECTS, STEPS, TESTIMONIALS, VOTE_TABS, VOTE_RACES, VOTE_STEPS, VOTE_FEATURES, CLOUDS, DATA_WORK } from './data.js'
import { CONTACT_EMAIL, BOOKING_LINK, VOTE_URL } from './config.js'

const ease = [0.2, 0.7, 0.2, 1]
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

function Logo({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#22D3EE" /><stop offset=".5" stopColor="#3B5BDB" /><stop offset="1" stopColor="#7C3AED" /></linearGradient></defs>
      <motion.path d="M5 8 L14.5 26 L22.5 13.5" fill="none" stroke="url(#lg)" strokeWidth="4.6" strokeLinejoin="round" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1, ease }} />
      <motion.circle cx="26.5" cy="8.5" r="3.4" fill="#7C3AED" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.9, type: 'spring', stiffness: 400, damping: 14 }} />
    </svg>
  )
}

function Reveal({ children, delay = 0, y = 32, className, as = 'div', ...rest }) {
  const Tag = motion[as]
  return (
    <Tag className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8, delay, ease }} {...rest}>
      {children}
    </Tag>
  )
}

function SectionHead({ eyebrow, title, accent, text }) {
  return (
    <div className="sec-head">
      <Reveal><span className="pill">{eyebrow}</span></Reveal>
      <Reveal delay={0.08} as="h2" className="h2">{title} <span className="grad">{accent}</span></Reveal>
      {text && <Reveal delay={0.16} as="p" className="lead center">{text}</Reveal>}
    </div>
  )
}

function Loader({ done }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div className="loader" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}>
          <div className="loader-in"><Logo size={72} /><motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="loader-word">vorexcore</motion.span></div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const prog = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24)
      let cur = ''
      NAV.forEach(([, id]) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < 140) cur = id })
      setActive(cur)
    }
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  const jump = (id) => { setOpen(false); setTimeout(() => go(id), 50) }
  return (
    <>
      <motion.div className="progress" style={{ scaleX: prog }} />
      <motion.header className={'nav' + (scrolled ? ' scrolled' : '')} initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, delay: 1.2, ease }}>
        <div className="wrap nav-in">
          <a href="#top" className="brand" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}><Logo /><span>vorexcore</span></a>
          <nav className="links" aria-label="Main">
            {NAV.map(([label, id]) => (
              <button key={id} className={'link' + (active === id ? ' on' : '')} onClick={() => jump(id)}>
                {label}
                {active === id && <motion.span layoutId="navline" className="navline" />}
              </button>
            ))}
          </nav>
          <button className="btn btn-primary sm hide-m" onClick={() => (BOOKING_LINK ? window.open(BOOKING_LINK, '_blank') : jump('contact'))}>Book a Call</button>
          <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div className="sheet" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }}>
              {NAV.map(([label, id], i) => (
                <motion.button key={id} className="sheet-link" initial={{ x: -16, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.05 * i }} onClick={() => jump(id)}>{label}</motion.button>
              ))}
              <button className="btn btn-primary" onClick={() => jump('contact')}>Book a Call</button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  )
}

const LINES = ['New lead received', 'Added to the CRM', 'Follow-up drafted', 'Meeting booked']

function ActivityCard() {
  const [n, setN] = useState(0)
  useEffect(() => { const t = setInterval(() => setN((v) => (v + 1) % (LINES.length + 2)), 1100); return () => clearInterval(t) }, [])
  return (
    <div className="card-activity">
      <div className="ca-head"><span className="dot" /> Workflow · Vorexcore <span className="live"><i /> Live</span></div>
      <div className="ca-body">
        {LINES.map((l, i) => (
          <motion.div key={l} className="ca-line" animate={{ opacity: n > i ? 1 : 0.25, x: n > i ? 0 : -6 }} transition={{ duration: 0.4 }}>
            <span className={'tick' + (n > i ? ' ok' : '')}>{n > i ? <Check size={12} /> : ''}</span>{l}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0), my = useMotionValue(0)
  const x1 = useTransform(mx, [-1, 1], [-14, 14]), y1 = useTransform(my, [-1, 1], [-10, 10])
  const x2 = useTransform(mx, [-1, 1], [20, -20]), y2 = useTransform(my, [-1, 1], [14, -14])
  const onMove = (e) => { if (reduce) return; const r = e.currentTarget.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width) * 2 - 1); my.set(((e.clientY - r.top) / r.height) * 2 - 1) }
  const words = ['Smarter', 'software', 'for']
  const accent = ['growing', 'businesses.']
  const wv = { hidden: { y: '110%' }, show: (i) => ({ y: 0, transition: { duration: 0.9, delay: 1.3 + i * 0.09, ease } }) }
  return (
    <section id="top" className="hero" onMouseMove={onMove}>
      <div className="hex-bg" aria-hidden="true" />
      <motion.div className="blob b1" animate={reduce ? {} : { x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="blob b2" animate={reduce ? {} : { x: [0, -50, 0], y: [0, -20, 0] }} transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }} />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.span className="pill" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.7, ease }}>Software house and AI agency</motion.span>
          <h1 className="h1" aria-label="Smarter software for growing businesses.">
            {words.map((w, i) => <span key={w} className="mask"><motion.span custom={i} variants={wv} initial="hidden" animate="show" className="word">{w}&nbsp;</motion.span></span>)}
            <br />
            {accent.map((w, i) => <span key={w} className="mask"><motion.span custom={i + 3} variants={wv} initial="hidden" animate="show" className="word grad shimmer">{w}&nbsp;</motion.span></span>)}
          </h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.8, ease }}>
            We build custom CRMs, e-commerce, web and mobile apps and automation that remove repetitive work. Deployed on AWS and Azure for clients in the United States and Europe.
          </motion.p>
          <motion.div className="cta-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.05, duration: 0.8, ease }}>
            <button className="btn btn-primary" onClick={() => go('contact')}>Book a Call <ArrowRight size={18} /></button>
            <button className="btn btn-ghost" onClick={() => go('portfolio')}>See Our Work</button>
          </motion.div>
          <motion.div className="chips" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.3, duration: 0.8 }}>
            <span><Check size={15} /> US and Europe clients</span><span><Check size={15} /> AWS and Azure</span><span><Check size={15} /> Ship in weeks, not months</span>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.92, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 1.6, duration: 1, ease }}>
          <motion.div style={{ x: x1, y: y1 }}><motion.div animate={reduce ? {} : { y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><ActivityCard /></motion.div></motion.div>
          <motion.div className="float f1" style={{ x: x2, y: y2 }}><motion.div animate={reduce ? {} : { y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}><Icons.LayoutDashboard size={18} /> Deal moved to Offer</motion.div></motion.div>
          <motion.div className="float f2" style={{ x: x1, y: y2 }}><motion.div animate={reduce ? {} : { y: [0, -10, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}><Icons.ShoppingCart size={18} /> Order received</motion.div></motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Marquee() {
  const row = [...TECH, ...TECH]
  return (
    <div className="marquee" aria-hidden="true"><div className="marquee-track">{row.map((t, i) => <span key={i}>{t}</span>)}</div></div>
  )
}

function Tilt({ children, className }) {
  const ref = useRef(null)
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const sx = useSpring(rx, { stiffness: 200, damping: 20 }), sy = useSpring(ry, { stiffness: 200, damping: 20 })
  const move = (e) => { const r = ref.current.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 8); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8) }
  const leave = () => { rx.set(0); ry.set(0) }
  return <motion.div ref={ref} className={className} style={{ rotateX: sx, rotateY: sy, transformPerspective: 800 }} onMouseMove={move} onMouseLeave={leave} whileHover={{ y: -4 }}>{children}</motion.div>
}

function Icon({ name, size = 22 }) { const C = Icons[name] || Icons.Circle; return <C size={size} /> }

function Hot() {
  return (
    <section className="sec" id="hot">
      <div className="wrap">
        <SectionHead eyebrow="Most in demand" title="Services clients ask for" accent="most" text="Four capabilities we deploy in weeks, not months." />
        <div className="grid g4">
          {HOT.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.08}>
              <Tilt className="card hot"><span className="badge">Trending</span><div className="ic"><Icon name={h.icon} /></div><h3>{h.title}</h3><p>{h.text}</p><div className="hot-foot"><b className="grad">{h.tag}</b></div></Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="sec alt" id="services">
      <div className="wrap">
        <SectionHead eyebrow="Our services" title="Full-stack capabilities," accent="built around you" text="From custom software to automation, everything your business needs to grow faster." />
        <div className="grid g3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <motion.div className="card svc" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                <div className="ic"><Icon name={s.icon} /></div><h3>{s.title}</h3><p>{s.text}</p>
                <span className="svc-arrow"><ArrowUpRight size={18} /></span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap about">
        <div>
          <Reveal><span className="pill">About us</span></Reveal>
          <Reveal delay={0.08} as="h2" className="h2 left">A software team that <span className="grad">actually delivers</span></Reveal>
          <Reveal delay={0.16} as="p" className="lead">Vorexcore Solutions LLC is an AI-first agency and software house. We build custom software, intelligent automation and AI agents that give businesses a measurable edge: faster operations, lower costs and more revenue.</Reveal>
          <Reveal delay={0.24} as="p" className="lead">Beyond automation we deliver complete digital products: web apps, mobile apps, e-commerce and social media marketing. One partner, every capability your business needs to scale.</Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="about-card">
            {['Clients in the United States and Europe', 'Cloud delivery on AWS and Azure', 'PostgreSQL and DynamoDB for data', 'React, Node.js and Python builds'].map((t, i) => (
              <motion.div key={t} className="about-row" initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease }}><span className="tick ok"><Check size={13} /></span>{t}</motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Vote() {
  const [tab, setTab] = useState(0)
  return (
    <section className="vote" id="vote">
      <div className="wrap vote-grid">
        <div>
          <Reveal><span className="pill dark">Featured project</span></Reveal>
          <Reveal delay={0.08} as="h2" className="h2 left light">IndTimes Vote: your whole ballot <span className="grad">in under a minute.</span></Reveal>
          <Reveal delay={0.16} as="p" className="lead light">A free, non-partisan voter guide for Independent Times News covering the November 3, 2026 election in all 50 states, from U.S. Senate down to the State House. Designed, built and deployed by Vorexcore on AWS.</Reveal>
          <Reveal delay={0.24}><a className="btn btn-amber" href={VOTE_URL} target="_blank" rel="noreferrer">Open the guide <ArrowUpRight size={18} /></a></Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="mock">
            <div className="tabs">{VOTE_TABS.map((t, i) => (<button key={t} className={'tab' + (tab === i ? ' on' : '')} onClick={() => setTab(i)}>{t}{tab === i && <motion.span layoutId="tabbg" className="tabbg" />}<em>{t}</em></button>))}</div>
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                {tab === 0 && (<div className="m-list"><b>Your Illinois ballot</b>{VOTE_RACES.map(([n, k], i) => (<motion.div className="m-row" key={n} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}><span>{n}</span><i>{k}</i></motion.div>))}</div>)}
                {tab === 1 && (<div className="m-list"><b>Compare on taxes</b><div className="m-cols">{[['Candidate A', 'Position in their own words.'], ['Candidate B', 'Position from a questionnaire.'], ['Candidate C', 'No statement yet, shown plainly.']].map(([n, t]) => (<div className="m-col" key={n}><b>{n}</b><p>{t}</p><u>Source linked</u></div>))}</div></div>)}
                {tab === 2 && (<div className="m-list"><div className="m-top"><b>Governor</b><span className="awaiting">Awaiting call</span></div>{[['Candidate A', 52, '#7C3AED'], ['Candidate B', 45, '#F4B63F'], ['Candidate C', 3, '#0E9F8A']].map(([n, p, c], i) => (<div key={n}><div className="m-bar-l"><span>{n}</span><span>{p}%</span></div><div className="m-bar"><motion.div initial={{ width: 0 }} animate={{ width: p + '%' }} transition={{ duration: 0.9, delay: 0.1 + i * 0.1, ease }} style={{ background: c }} /></div></div>))}<small>78% of votes counted. Unofficial until states certify.</small></div>)}
              </motion.div>
            </AnimatePresence>
            <small className="sample">Sample data for illustration.</small>
          </div>
        </Reveal>
      </div>
      <div className="wrap">
        <div className="vsteps">{VOTE_STEPS.map(([t, d], i) => (<Reveal key={t} delay={i * 0.1}><div className="vstep"><span className="grad num">{i + 1}</span><h4>{t}</h4><p>{d}</p></div></Reveal>))}</div>
        <div className="vfeats">{VOTE_FEATURES.map((f, i) => (<Reveal key={f} delay={(i % 3) * 0.08}><div className="vfeat"><Check size={16} /> {f}</div></Reveal>))}</div>
      </div>
    </section>
  )
}

function Portfolio() {
  const [f, setF] = useState('All')
  const shown = PROJECTS.filter((p) => f === 'All' || p.cats.includes(f))
  return (
    <section className="sec alt" id="portfolio">
      <div className="wrap">
        <SectionHead eyebrow="Portfolio" title="Software and automation" accent="case studies" text="Real projects built for businesses that wanted to move faster." />
        <Reveal className="filters">
          {FILTERS.map((x) => (<button key={x} className={'fbtn' + (f === x ? ' on' : '')} onClick={() => setF(x)}>{f === x && <motion.span layoutId="fbg" className="fbg" />}<span>{x}</span></button>))}
        </Reveal>
        <motion.div layout className="grid g3 pgrid">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.article layout key={p.title} className="card proj" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }} transition={{ duration: 0.45, ease }} whileHover={{ y: -6 }}>
                <div className={'proj-top ' + p.hue}><span>{p.abbr || p.title.split(':')[0].slice(0, 2).toUpperCase()}</span></div>
                <div className="proj-body">
                  <small className="tagline">{p.tag}</small>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <div className="stack">{p.stack.map((s) => <i key={s}>{s}</i>)}</div>
                  {p.links.length > 0 && <div className="plinks">{p.links.map(([l, u]) => (<a key={l} href={u} target="_blank" rel="noreferrer">{l} <ArrowUpRight size={14} /></a>))}</div>}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '100%']), { stiffness: 100, damping: 30 })
  return (
    <section className="sec" id="process">
      <div className="wrap">
        <SectionHead eyebrow="Our process" title="From idea" accent="to reality" />
        <div className="timeline" ref={ref}>
          <div className="tl-line"><motion.div className="tl-fill" style={{ height: h }} /></div>
          {STEPS.map(([t, d], i) => (
            <motion.div key={t} className={'tl-item ' + (i % 2 ? 'r' : 'l')} initial={{ opacity: 0, x: i % 2 ? 40 : -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8, ease }}>
              <span className="tl-dot">{i + 1}</span>
              <div className="card"><h3>{t}</h3><p>{d}</p></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stars({ n }) {
  return <span className="stars" aria-label={`${n} out of 5 stars`}>{Array.from({ length: n }).map((_, i) => <Icons.Star key={i} size={15} fill="currentColor" />)}</span>
}
function QuoteCard({ t, featured }) {
  return (
    <Tilt className={'card quote' + (featured ? ' featured' : '')}>
      <Icons.Quote className="q-ic" size={featured ? 34 : 28} />
      {t.stars ? <Stars n={t.stars} /> : null}
      <p>{t.quote}</p>
      <div className="who"><span className="av">{t.name[0]}</span><div><b>{t.name}</b><small>{t.role}{t.note ? ' · ' + t.note : ''}</small></div></div>
    </Tilt>
  )
}
function Testimonials() {
  const [first, ...rest] = TESTIMONIALS
  return (
    <section className="sec alt" id="testimonials">
      <div className="wrap">
        <SectionHead eyebrow="Testimonials" title="What our clients" accent="say" />
        <Reveal><QuoteCard t={first} featured /></Reveal>
        <div className="grid g3 quotes">
          {rest.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.1}><QuoteCard t={t} /></Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
function Cloud() {
  return (
    <section className="cloud" id="cloud">
      <div className="wrap">
        <SectionHead eyebrow="Cloud and data" title="Dedicated cloud engineering" accent="for your data" text="We design, migrate, secure and run your infrastructure and data on AWS, Azure and Oracle Cloud, so your systems stay fast, safe and affordable." />
        <div className="grid g4 clouds">
          {CLOUDS.map((c, i) => (
            <Reveal key={c.short} delay={i * 0.08}>
              <motion.div className="card cloud-card" whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }}>
                <span className="cloud-badge">{c.short}</span>
                <h3>{c.name}</h3>
                <p>{c.text}</p>
                <div className="stack">{c.tags.map((t) => <i key={t}>{t}</i>)}</div>
              </motion.div>
            </Reveal>
          ))}
        </div>
        <div className="grid g3 datawork">
          {DATA_WORK.map(([icon, title, text], i) => (
            <Reveal key={title} delay={(i % 3) * 0.08}>
              <div className="dw"><div className="ic"><Icon name={icon} /></div><div><h4>{title}</h4><p>{text}</p></div></div>
            </Reveal>
          ))}
        </div>
        <Reveal><p className="cloud-proof"><Icons.Server size={18} /> IndTimes Vote runs fully on AWS: React, Lambda, API Gateway, DynamoDB, S3 and Amplify.</p></Reveal>
      </div>
    </section>
  )
}
function Contact() {
  const [f, setF] = useState({ name: '', email: '', msg: '' })
  const send = (e) => {
    e.preventDefault()
    const s = encodeURIComponent('Project enquiry from ' + f.name)
    const b = encodeURIComponent(f.msg + '\n\nFrom: ' + f.name + ' (' + f.email + ')')
    window.location.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + s + '&body=' + b
  }
  return (
    <section className="sec" id="contact">
      <div className="wrap">
        <motion.div className="contact" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.9, ease }}>
          <div>
            <h2 className="h2 left light">Tell us what you are <span className="grad">building.</span></h2>
            <p className="lead light">Share a short brief. We reply with questions, a plan and a fixed-milestone quote.</p>
            <p className="lead light small">{CONTACT_EMAIL}</p>
          </div>
          <form onSubmit={send} className="form">
            <label htmlFor="n">Name</label><input id="n" required value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            <label htmlFor="e">Email</label><input id="e" type="email" required value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
            <label htmlFor="m">Project brief</label><textarea id="m" rows="4" required value={f.msg} onChange={(e) => setF({ ...f, msg: e.target.value })} />
            <button className="btn btn-amber" type="submit">Send brief <ArrowRight size={18} /></button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer"><div className="wrap foot-in"><a href="#top" className="brand" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}><Logo size={28} /><span>vorexcore</span></a><span>© 2026 Vorexcore Solutions LLC</span></div></footer>
  )
}

export default function App() {
  const [done, setDone] = useState(false)
  useEffect(() => { const t = setTimeout(() => setDone(true), 1500); return () => clearTimeout(t) }, [])
  return (
    <>
      <Loader done={done} />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Hot />
        <Services />
        <About />
        <Vote />
        <Portfolio />
        <Cloud />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
