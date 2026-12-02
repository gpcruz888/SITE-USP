import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react'
import { ArrowRight, CalendarDays, Clock3, Mail, MapPin, Ticket } from 'lucide-react'
import { MasterclassForm } from '@/components/forms/MasterclassForm'
import { Icon } from '@/components/ui/Icon'
import { Logo } from '@/components/ui/Logo'
import { banners } from '@/data/banners'
import { contact } from '@/data/contact'
import logoEcaUsp2017 from '@/img/logo_ECA_USP_2017.png'
import renataBinottoCutout from '@/img/renata-binotto-cutout.png'
import '@/styles/masterclass.css'

const PAGE_TITLE = 'Masterclass 08.12 — GESTCORP ECA-USP | Renata Binotto'
const PAGE_DESCRIPTION =
  'Masterclass gratuita com Renata Binotto na ECA-USP (08/12 às 19h30): como os CEOs consomem conteúdo e constroem reputação no LinkedIn.'

const mcNavItems = [
  { label: 'A aula', href: '#sobre-a-aula' },
  { label: 'Palestrante', href: '#palestrante' },
  { label: 'GESTCORP', href: '#gestcorp' },
  { label: 'Inscrição', href: '#inscricao' },
] as const

const eventFacts = [
  { label: 'Data', value: 'Terça-feira, 8 de dezembro', icon: CalendarDays },
  { label: 'Horário', value: '19h30', icon: Clock3 },
  { label: 'Local', value: 'Presencial: sala 03 do CRP, ECA-USP (Butantã)', icon: MapPin },
  { label: 'Participação', value: 'Inscrição gratuita', icon: Ticket },
] as const

const explorationTopics = [
  'Como os CEOs consomem informação',
  'Como as estratégias de comunicação deles no LinkedIn constroem autoridade e influência',
  'Que comportamentos e escolhas de comunicação fazem uma liderança ganhar relevância no ambiente digital',
] as const

function delayStyle(ms: number): CSSProperties {
  return { '--mc-delay': `${ms}ms` } as CSSProperties
}

function MasterclassHeader({ progress }: { progress: number }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.toggleAttribute('data-menu-open', open)
    if (!open) {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      return
    }
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
    return () => {
      document.body.style.overflow = ''
      document.body.style.paddingRight = ''
      document.body.removeAttribute('data-menu-open')
    }
  }, [open])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        document.querySelector<HTMLButtonElement>('[aria-controls="mc-menu-mobile"]')?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [open])

  return (
    <header
      className={['mc-masthead', scrolled ? 'mc-masthead--scrolled' : ''].filter(Boolean).join(' ')}
    >
      <div className="container-site mc-masthead-inner">
        <div className="mc-masthead-brand">
          <a
            href="/"
            className="shrink-0 no-underline transition-opacity hover:opacity-80 focus-visible:outline-blue"
            onClick={() => setOpen(false)}
            aria-label="Gestcorp ECA-USP — início"
          >
            <Logo eca />
          </a>
        </div>

        <div className="flex items-center gap-7">
          <nav className="mc-masthead-nav" aria-label="Navegação Principal">
            {mcNavItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#inscricao" className="mc-btn mc-btn--primary mc-btn--sm mc-desktop-cta">
            Quero me inscrever
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-cream-warm text-blue-deep ring-1 ring-border transition-colors hover:bg-blue-soft focus-visible:outline-blue lg:hidden"
            aria-expanded={open}
            aria-controls="mc-menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? 'Fechar' : 'Abrir'} menu</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              {open ? (
                <path
                  d="M4 4l12 12M16 4L4 16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <>
                  <path d="M3 6h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M3 11h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M3 16h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      <div id="mc-menu-mobile" hidden={!open} className="border-t border-border bg-white lg:hidden">
        <nav
          className="container-site flex max-h-[min(70svh,30rem)] flex-col overflow-y-auto py-5"
          aria-label="Navegação Mobile"
        >
          {mcNavItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-border/60 py-3.5 text-base font-medium tracking-tight text-blue-deep no-underline transition-colors hover:text-blue"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-5 pb-1">
            <a
              href="#inscricao"
              className="mc-btn mc-btn--primary mc-btn--full"
              onClick={() => setOpen(false)}
            >
              Quero me inscrever
            </a>
          </div>
        </nav>
      </div>

      <div
        className="mc-scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
    </header>
  )
}

function MasterclassStickyCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      const form = document.getElementById('inscricao')
      const formTop = form ? form.getBoundingClientRect().top + y : Number.POSITIVE_INFINITY
      const nearForm = y + window.innerHeight > formTop - 80
      setVisible(y > 540 && !nearForm)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      className={['sticky-cta mc-sticky', visible ? 'sticky-cta--visible' : '']
        .filter(Boolean)
        .join(' ')}
      aria-hidden={!visible}
    >
      <div className="sticky-cta__inner">
        <div className="min-w-0">
          <p className="mc-sticky-kicker">Inscrição gratuita</p>
          <p className="mc-sticky-title truncate">Masterclass 08.12 · 19h30 · ECA-USP</p>
        </div>
        <a href="#inscricao" className="mc-btn mc-btn--primary mc-btn--sm" tabIndex={visible ? 0 : -1}>
          Quero me inscrever
        </a>
      </div>
    </div>
  )
}

export function Masterclass() {
  const pageRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const previousTitle = document.title
    document.title = PAGE_TITLE

    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? ''
    if (meta) {
      meta.setAttribute('content', PAGE_DESCRIPTION)
    }

    return () => {
      document.title = previousTitle
      if (meta) {
        meta.setAttribute('content', previousDescription)
      }
    }
  }, [])

  useEffect(() => {
    const page = pageRef.current
    if (!page) return

    const targets = Array.from(page.querySelectorAll<HTMLElement>('[data-mc-reveal]'))
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('mc-revealed'))
      return
    }

    page.classList.add('mc-reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('mc-revealed')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -60px 0px' },
    )

    const viewCutoff = window.innerHeight * 0.92
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top <= viewCutoff) {
        el.classList.add('mc-revealed')
      } else {
        observer.observe(el)
      }
    })

    const onFocusIn = (event: FocusEvent) => {
      const target = event.target
      if (!(target instanceof Element)) return
      const block = target.closest<HTMLElement>('[data-mc-reveal]')
      if (!block || block.classList.contains('mc-revealed')) return
      block.classList.add('mc-revealed')
      observer.unobserve(block)
    }

    page.addEventListener('focusin', onFocusIn, true)

    return () => {
      observer.disconnect()
      page.removeEventListener('focusin', onFocusIn, true)
      page.classList.remove('mc-reveal-ready')
    }
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId: number | null = null

    const updateScrollEffects = () => {
      rafId = null
      const doc = document.documentElement
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll))
      setScrollProgress(ratio)

      if (!reduced && heroRef.current) {
        const heroHeight = Math.max(1, heroRef.current.offsetHeight)
        const heroRatio = Math.min(1, Math.max(0, window.scrollY / heroHeight))
        heroRef.current.style.setProperty('--mc-hero-scroll', heroRatio.toFixed(4))
      }
    }

    const onScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateScrollEffects)
    }

    updateScrollEffects()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  function handleStageMouseMove(event: MouseEvent<HTMLDivElement>) {
    const stage = stageRef.current
    if (!stage) return
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(pointer: fine)').matches
    ) {
      return
    }
    const rect = stage.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2
    const y = ((event.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2
    stage.style.setProperty('--mc-mx', x.toFixed(3))
    stage.style.setProperty('--mc-my', y.toFixed(3))
  }

  function handleStageMouseLeave() {
    const stage = stageRef.current
    if (!stage) return
    stage.style.setProperty('--mc-mx', '0')
    stage.style.setProperty('--mc-my', '0')
  }

  return (
    <div ref={pageRef} className="mc-page">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:border focus:border-blue focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-blue focus:shadow-md"
      >
        Ir para o conteúdo principal
      </a>

      <MasterclassHeader progress={scrollProgress} />

      <main id="conteudo-principal">
        <section ref={heroRef} id="topo" className="mc-hero" aria-labelledby="mc-hero-title">
          <svg
            className="mc-hero-bg-arcs"
            viewBox="0 0 1440 620"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <circle cx="960" cy="480" r="390" stroke="#f66403" strokeOpacity="0.11" strokeWidth="1.5" />
            <circle cx="1160" cy="210" r="310" stroke="#f66403" strokeOpacity="0.08" strokeWidth="1.5" />
          </svg>

          <div className="container-site">
            <div className="mc-hero-grid">
              <div className="mc-hero-copy">
                <p className="mc-hero-kicker">Masterclass GESTCORP ECA-USP | Renata Binotto</p>

                <h1 id="mc-hero-title">
                  Da informação à influência: como os CEOs consomem conteúdo e constroem{' '}
                  <span className="mc-hero-title-accent">reputação no LinkedIn</span>
                </h1>

                <p className="mc-hero-lead">
                  Renata Binotto, vice-presidente de Atendimento da FleishmanHillard Brasil, analisou
                  como os CEOs se informam e como usam o LinkedIn para construir autoridade e
                  influência. Na masterclass, ela mostra o que faz uma liderança ganhar relevância
                  no ambiente digital.
                </p>

                <div className="mc-hero-actions">
                  <a href="#inscricao" className="mc-btn mc-btn--primary">
                    Quero me inscrever
                    <Icon icon={ArrowRight} size={18} strokeWidth={2.2} />
                  </a>
                </div>
              </div>

              <div
                ref={stageRef}
                className="mc-hero-stage"
                onMouseMove={handleStageMouseMove}
                onMouseLeave={handleStageMouseLeave}
              >
                <div className="mc-hero-figure">
                  <div className="mc-hero-halo" aria-hidden="true" />
                  <div className="mc-hero-circle" aria-hidden="true" />
                  <img
                    src={renataBinottoCutout}
                    alt="Foto de Renata Binotto"
                    className="mc-hero-renata"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                </div>

                <div className="mc-docket-enter">
                  <aside className="mc-docket" aria-label="Informações da masterclass">
                    <div className="mc-docket-top">
                      <div className="mc-docket-date" aria-hidden="true">
                        <span>08</span>
                        <span className="mc-docket-date-month">.12</span>
                      </div>
                      <p className="mc-docket-sub">
                        Masterclass presencial
                        <br />
                        ECA-USP
                      </p>
                    </div>

                    <ul className="mc-docket-list">
                      {eventFacts.map((item) => (
                        <li key={item.label} className="mc-docket-item">
                          <span className="mc-docket-icon" aria-hidden="true">
                            <Icon icon={item.icon} size={17} strokeWidth={1.9} />
                          </span>
                          <span className="mc-docket-text">{item.value}</span>
                        </li>
                      ))}
                    </ul>
                  </aside>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sobre-a-aula" className="mc-explore" aria-labelledby="sobre-a-aula-title">
          <div className="container-site">
            <div className="mc-explore-grid">
              <div className="mc-explore-intro-col" data-mc-reveal="left">
                <p className="mc-kicker">
                  <span className="mc-kicker-num">01 /</span> A masterclass
                </p>
                <h2 id="sobre-a-aula-title" className="mc-explore-title">
                  O que a aula vai explorar
                </h2>
                <p className="mc-explore-intro">
                  Publicar com frequência faz uma liderança ser vista. Isso não quer dizer que ela
                  seja lida como referência no assunto em que atua. A masterclass parte dessa
                  diferença e da análise que Renata fez de dez perfis de executivos Top Voices para
                  uma participação na Mega Brasil.
                </p>
              </div>

              <div>
                <ul className="mc-topics-list">
                  {explorationTopics.map((topic, index) => (
                    <li
                      key={topic}
                      className="mc-topic-row"
                      data-mc-reveal="up"
                      style={delayStyle(index * 110)}
                    >
                      <span className="mc-topic-num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="mc-topic-text">{topic}</span>
                    </li>
                  ))}
                </ul>

                <div className="mc-audience-note" data-mc-reveal="scale" style={delayStyle(160)}>
                  <p>
                    A aula foi pensada para quem atua em Comunicação Corporativa, Relações Públicas,
                    reputação, marca, assessoria e comunicação de liderança, e para gestores que
                    cuidam da presença pública de executivos.
                  </p>
                  <div className="mt-5">
                    <a href="#inscricao" className="mc-btn mc-btn--primary">
                      Quero me inscrever
                      <Icon icon={ArrowRight} size={18} strokeWidth={2.2} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="palestrante" className="mc-speaker" aria-labelledby="palestrante-title">
          <div className="container-site">
            <div className="mc-speaker-card" data-mc-reveal="up">
              <div className="mc-speaker-quarter" aria-hidden="true" />
              <svg
                className="mc-speaker-arcs"
                viewBox="0 0 1100 420"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M720 420 C760 220 910 80 1100 55"
                  stroke="#ffffff"
                  strokeOpacity="0.14"
                  strokeWidth="1.5"
                />
                <path
                  d="M840 420 C880 265 980 175 1100 145"
                  stroke="#f66403"
                  strokeOpacity="0.52"
                  strokeWidth="1.5"
                />
              </svg>

              <div className="mc-speaker-grid">
                <div
                  className="mc-speaker-portrait-col"
                  data-mc-reveal="scale"
                  style={delayStyle(120)}
                >
                  <div className="mc-speaker-portrait">
                    <img
                      src={renataBinottoCutout}
                      alt="Foto de Renata Binotto"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="mc-photo-sheen" aria-hidden="true" />
                  </div>
                  <p className="mc-speaker-caption">Renata Binotto · GESTCORP · Turma 2000</p>
                </div>

                <div className="mc-speaker-bio" data-mc-reveal="right" style={delayStyle(180)}>
                  <p className="mc-kicker mc-kicker--light">
                    <span className="mc-kicker-num">02 /</span> Palestrante
                  </p>
                  <h2 id="palestrante-title" className="mc-speaker-heading">
                    Quem conduz a masterclass
                  </h2>
                  <h3 className="mc-speaker-name">Renata Binotto</h3>
                  <div className="mc-speaker-rule" aria-hidden="true" />
                  <p className="mc-speaker-bio-text">
                    Vice-presidente de Atendimento da FleishmanHillard Brasil. Ex-aluna do GESTCORP,
                    da turma de 2000.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="gestcorp" className="mc-gestcorp" aria-labelledby="gestcorp-title">
          <div className="container-site">
            <div className="mc-gestcorp-card" data-mc-reveal="up">
              <div className="mc-gestcorp-copy" data-mc-reveal="left" style={delayStyle(100)}>
                <p className="mc-kicker">
                  <span className="mc-kicker-num">03 /</span> Especialização
                </p>
                <h2 id="gestcorp-title" className="mc-gestcorp-title">
                  Uma masterclass do GESTCORP ECA-USP
                </h2>
                <p className="mc-gestcorp-text">
                  O GESTCORP é a especialização em Gestão Estratégica em Comunicação Organizacional
                  e Relações Públicas da Escola de Comunicações e Artes da USP. A próxima turma
                  começa em 2027, com aulas 100% presenciais no campus Butantã.
                </p>
                <div className="mt-7">
                  <a href="/" className="mc-btn mc-btn--outline-blue">
                    Conheça a especialização
                    <Icon icon={ArrowRight} size={17} strokeWidth={2.2} />
                  </a>
                </div>
              </div>

              <div className="mc-gestcorp-media" data-mc-reveal="photo" style={delayStyle(140)}>
                <img
                  src={banners.experiencia}
                  alt="Estudantes no campus da ECA-USP na Cidade Universitária"
                  loading="lazy"
                  decoding="async"
                />
                <span className="mc-photo-sheen" aria-hidden="true" />
                <svg
                  className="mc-gestcorp-curve"
                  viewBox="0 0 112 360"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d="M0 0 H76 C22 108 22 252 76 360 H0 Z" fill="#eef3fb" />
                  <path
                    d="M76 0 C22 108 22 252 76 360"
                    stroke="#0860f6"
                    strokeOpacity="0.45"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section id="inscricao" className="mc-register" aria-labelledby="mc-inscricao-title">
          <div className="container-site">
            <div className="mc-register-grid">
              <div className="mc-register-aside" data-mc-reveal="left">
                <p className="mc-kicker">
                  <span className="mc-kicker-num">04 /</span> Inscrição gratuita
                </p>
                <h2 id="mc-inscricao-title" className="mc-register-title">
                  Faça sua inscrição
                </h2>
                <p className="mc-register-lead">
                  Masterclass com Renata Binotto, terça-feira, 8 de dezembro, às 19h30, na sala 03
                  do CRP, ECA-USP.
                </p>

                <dl className="mc-register-summary">
                  {eventFacts.map((item, index) => (
                    <div
                      key={item.label}
                      className="mc-register-summary-row"
                      data-mc-reveal="up"
                      style={delayStyle(index * 60)}
                    >
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mc-register-panel" data-mc-reveal="right" style={delayStyle(120)}>
                <MasterclassForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="mc-footer" data-mc-reveal="up">
        <div className="container-site">
          <div className="mc-footer-grid">
            <div>
              <div className="mc-footer-logos">
                <Logo gestcorp />
                <Logo eca light />
              </div>
              <p className="mc-footer-title">{contact.identification}</p>
              <p className="mc-footer-sub">{contact.department}</p>
            </div>

            <div>
              <h2 className="mc-footer-heading">Masterclass</h2>
              <ul className="mc-footer-nav">
                {mcNavItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
                <li>
                  <a href="/">Conheça a especialização</a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="mc-footer-heading">Contato e campus</h2>
              <address className="mc-footer-address">
                <span className="mc-footer-address-row">
                  <Icon icon={MapPin} size={16} strokeWidth={1.75} />
                  <span>{contact.address}</span>
                </span>
                <span className="mc-footer-address-row">
                  <Icon icon={Mail} size={16} strokeWidth={1.75} />
                  <a href={`mailto:${contact.email}`}>{contact.email}</a>
                </span>
              </address>

              <div className="mc-footer-socials">
                {contact.social.linkedin && (
                  <a
                    href={contact.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="mc-footer-social-btn"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect width="4" height="12" x="2" y="9" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </a>
                )}
                {contact.social.instagram && (
                  <a
                    href={contact.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="mc-footer-social-btn"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>
                )}
                {contact.social.facebook && (
                  <a
                    href={contact.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="mc-footer-social-btn"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="mc-footer-bottom">
            <div className="mc-footer-bottom-brand">
              <img src={logoEcaUsp2017} alt="Logo ECA-USP" />
              <span>Escola de Comunicações e Artes · Universidade de São Paulo</span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <a href={contact.ecaUrl} target="_blank" rel="noopener noreferrer">
                ECA-USP
              </a>
              <a href={contact.privacyPolicyUrl}>Política de privacidade</a>
            </div>
          </div>
        </div>
      </footer>

      <MasterclassStickyCta />
    </div>
  )
}
