import { useEffect, useState } from 'react'
import { ArrowRight, CalendarDays, Clock3, MapPin, Ticket } from 'lucide-react'
import { MasterclassForm } from '@/components/forms/MasterclassForm'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Logo } from '@/components/ui/Logo'
import { banners } from '@/data/banners'
import renataBinottoFoto from '@/img/renata-binotto.jpg'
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

function MasterclassHeader() {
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

          <span className="mc-masthead-stamp" aria-hidden="true">
            <span className="mc-masthead-stamp-dot" />
            08.12 · 19H30 · ECA-USP
          </span>
        </div>

        <div className="flex items-center gap-6">
          <nav className="mc-masthead-nav" aria-label="Navegação Principal">
            {mcNavItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <Button href="#inscricao" size="sm" className="mc-desktop-cta">
            Quero me inscrever
          </Button>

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
            <Button
              href="#inscricao"
              className="w-full justify-center"
              size="lg"
              onClick={() => setOpen(false)}
            >
              Quero me inscrever
            </Button>
          </div>
        </nav>
      </div>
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
        <Button href="#inscricao" size="sm" tabIndex={visible ? 0 : -1}>
          Quero me inscrever
        </Button>
      </div>
    </div>
  )
}

export function Masterclass() {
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

  return (
    <div className="mc-page">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:border focus:border-blue focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-blue focus:shadow-md"
      >
        Ir para o conteúdo principal
      </a>

      <MasterclassHeader />

      <main id="conteudo-principal">
        <section id="topo" className="mc-hero" aria-labelledby="mc-hero-title">
          <div className="container-site">
            <div className="mc-hero-grid">
              <div className="mc-hero-copy">
                <p className="mc-hero-kicker">Masterclass GESTCORP ECA-USP | Renata Binotto</p>

                <h1 id="mc-hero-title">
                  <span className="mc-hero-title-accent">Da informação à influência:</span> como os
                  CEOs consomem conteúdo e constroem reputação no LinkedIn
                </h1>

                <p className="mc-hero-lead">
                  Renata Binotto, vice-presidente de Atendimento da FleishmanHillard Brasil, analisou
                  como os CEOs se informam e como usam o LinkedIn para construir autoridade e
                  influência. Na masterclass, ela mostra o que faz uma liderança ganhar relevância
                  no ambiente digital.
                </p>

                <div className="mc-hero-actions">
                  <Button href="#inscricao" size="lg" className="group/cta">
                    Quero me inscrever
                    <Icon
                      icon={ArrowRight}
                      size={18}
                      strokeWidth={2}
                      className="transition-transform duration-200 group-hover/cta:translate-x-0.5"
                    />
                  </Button>
                </div>
              </div>

              <aside className="mc-docket" aria-label="Informações da masterclass">
                <div className="mc-docket-top">
                  <div className="mc-docket-top-row">
                    <div className="mc-docket-date" aria-hidden="true">
                      <span>08</span>
                      <span className="mc-docket-date-month">.12</span>
                    </div>
                    <div className="mc-docket-mark">
                      <Logo gestcorp />
                    </div>
                  </div>
                  <div className="mc-docket-edition" aria-hidden="true">
                    <span>Masterclass presencial</span>
                    <span>ECA-USP</span>
                  </div>
                </div>

                <ul className="mc-docket-list">
                  {eventFacts.map((item) => (
                    <li key={item.label} className="mc-docket-item">
                      <span className="mc-docket-icon" aria-hidden="true">
                        <Icon icon={item.icon} size={18} strokeWidth={1.85} />
                      </span>
                      <span className="mc-docket-text">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>

        <section id="sobre-a-aula" className="mc-explore" aria-labelledby="sobre-a-aula-title">
          <div className="container-site">
            <div className="mc-explore-grid">
              <div className="mc-explore-sticky">
                <p className="mc-index-label">01 / A masterclass</p>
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
                    <li key={topic} className="mc-topic-row">
                      <span className="mc-topic-num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="mc-topic-text">{topic}</span>
                    </li>
                  ))}
                </ul>

                <div className="mc-audience-note">
                  <p>
                    A aula foi pensada para quem atua em Comunicação Corporativa, Relações Públicas,
                    reputação, marca, assessoria e comunicação de liderança, e para gestores que
                    cuidam da presença pública de executivos.
                  </p>
                  <div className="mt-6">
                    <Button href="#inscricao" size="lg" className="group/cta">
                      Quero me inscrever
                      <Icon
                        icon={ArrowRight}
                        size={18}
                        strokeWidth={2}
                        className="transition-transform duration-200 group-hover/cta:translate-x-0.5"
                      />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="palestrante" className="mc-speaker" aria-labelledby="palestrante-title">
          <div className="container-site">
            <div className="mc-speaker-grid">
              <div className="mc-speaker-portrait-wrap">
                <div className="mc-speaker-portrait">
                  <img
                    src={renataBinottoFoto}
                    alt="Foto de Renata Binotto"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="mc-speaker-caption" aria-hidden="true">
                  <span>Renata Binotto</span>
                  <span>GESTCORP · Turma 2000</span>
                </div>
              </div>

              <div className="mc-speaker-bio">
                <p className="mc-index-label mc-index-label--light">02 / Palestrante</p>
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
        </section>

        <section id="gestcorp" className="mc-gestcorp" aria-labelledby="gestcorp-title">
          <div className="container-site">
            <div className="mc-gestcorp-card">
              <div className="mc-gestcorp-copy">
                <p className="mc-index-label mc-index-label--light">03 / Especialização</p>
                <h2 id="gestcorp-title" className="mc-gestcorp-title">
                  Uma masterclass do GESTCORP ECA-USP
                </h2>
                <p className="mc-gestcorp-text">
                  O GESTCORP é a especialização em Gestão Estratégica em Comunicação Organizacional
                  e Relações Públicas da Escola de Comunicações e Artes da USP. A próxima turma
                  começa em 2027, com aulas 100% presenciais no campus Butantã.
                </p>
                <div className="mt-8">
                  <Button href="/" variant="outline-light" size="lg" className="group/cta">
                    Conheça a especialização
                    <Icon
                      icon={ArrowRight}
                      size={18}
                      strokeWidth={2}
                      className="transition-transform duration-200 group-hover/cta:translate-x-0.5"
                    />
                  </Button>
                </div>
              </div>

              <div className="mc-gestcorp-media">
                <img
                  src={banners.uspEca}
                  alt="Campus da ECA-USP na Cidade Universitária"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </section>

        <section id="inscricao" className="mc-register" aria-labelledby="mc-inscricao-title">
          <div className="container-site">
            <div className="mc-register-grid">
              <div className="mc-register-aside">
                <p className="mc-index-label">04 / Inscrição gratuita</p>
                <h2 id="mc-inscricao-title" className="mc-register-title">
                  Faça sua inscrição
                </h2>
                <p className="mc-register-lead">
                  Masterclass com Renata Binotto, terça-feira, 8 de dezembro, às 19h30, na sala 03
                  do CRP, ECA-USP.
                </p>

                <dl className="mc-register-summary">
                  {eventFacts.map((item) => (
                    <div key={item.label} className="mc-register-summary-row">
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mc-register-panel">
                <MasterclassForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <MasterclassStickyCta />
      <Footer />
    </div>
  )
}
