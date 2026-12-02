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
    const onScroll = () => setScrolled(window.scrollY > 24)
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
        document.querySelector<HTMLButtonElement>('[aria-controls="menu-mobile"]')?.focus()
      }
    }
    const desktop = window.matchMedia('(min-width: 1280px)')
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

  const onDark = !scrolled && !open
  const floated = scrolled || open

  return (
    <header
      className={[
        'site-header fixed inset-x-0 top-0 z-50 transition-all duration-300',
        floated ? 'site-header--floated' : '',
      ].join(' ')}
    >
      <div
        className={[
          'site-header-surface transition-all duration-300',
          floated
            ? 'overflow-hidden rounded-xl border border-border/60 bg-cream-warm/96 shadow-[0_10px_36px_rgba(17,38,75,0.10)] backdrop-blur-md sm:rounded-2xl'
            : 'border border-transparent bg-transparent',
        ].join(' ')}
      >
        <div className="container-site flex h-16 items-center justify-between gap-4 md:h-20 md:gap-6">
          <div className="flex min-w-0 items-center gap-7 lg:gap-9">
            <a
              href="/"
              className="shrink-0 no-underline transition-opacity hover:opacity-85 focus-visible:outline-blue"
              onClick={() => setOpen(false)}
              aria-label="Gestcorp ECA-USP — início"
            >
              <Logo eca light={onDark} />
            </a>

            <nav
              className="hidden items-center gap-4 xl:flex xl:gap-5"
              aria-label="Navegação Principal"
            >
              {mcNavItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={[
                    'whitespace-nowrap text-[0.8125rem] font-medium tracking-tight no-underline transition-colors focus-visible:outline-blue xl:text-[0.875rem]',
                    onDark ? 'text-white/80 hover:text-white' : 'text-blue-deep hover:text-blue',
                  ].join(' ')}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Button href="#inscricao" size="sm" className="hidden sm:inline-flex">
              Quero me inscrever
            </Button>

            <button
              type="button"
              className={[
                'inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors focus-visible:outline-blue xl:hidden',
                onDark
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-cream-light text-blue-deep hover:bg-blue-soft',
              ].join(' ')}
              aria-expanded={open}
              aria-controls="menu-mobile"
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

        <div id="menu-mobile" hidden={!open} className="border-t border-border/80 xl:hidden">
          <nav
            className="container-site flex max-h-[min(70svh,32rem)] flex-col overflow-y-auto py-6"
            aria-label="Navegação Mobile"
          >
            {mcNavItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-border/50 py-4 text-base font-medium tracking-tight text-blue-deep no-underline transition-colors hover:text-blue"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-6 pb-2">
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
      setVisible(y > 520 && !nearForm)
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
      className={['sticky-cta', visible ? 'sticky-cta--visible' : ''].filter(Boolean).join(' ')}
      aria-hidden={!visible}
    >
      <div className="sticky-cta__inner">
        <div className="min-w-0">
          <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-blue uppercase">
            Inscrição gratuita
          </p>
          <p className="truncate text-sm font-semibold text-blue-deep md:text-[0.9375rem]">
            Masterclass 08.12 · 19h30 · ECA-USP
          </p>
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
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:border focus:border-blue focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-blue focus:shadow-md"
      >
        Ir para o conteúdo principal
      </a>

      <MasterclassHeader />

      <main id="conteudo-principal">
        <section id="topo" className="mc-hero" aria-labelledby="mc-hero-title">
          <div className="mc-hero-layout">
            <div className="mc-hero-narrative">
              <div className="mc-hero-content">
                <div>
                  <Logo gestcorp />
                </div>

                <p className="mc-hero-kicker">Masterclass GESTCORP ECA-USP | Renata Binotto</p>

                <h1 id="mc-hero-title">
                  Da informação à influência: como os CEOs consomem conteúdo e constroem reputação
                  no LinkedIn
                </h1>

                <p className="mc-hero-lead">
                  Renata Binotto, vice-presidente de Atendimento da FleishmanHillard Brasil, analisou
                  como os CEOs se informam e como usam o LinkedIn para construir autoridade e
                  influência. Na masterclass, ela mostra o que faz uma liderança ganhar relevância
                  no ambiente digital.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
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

            <div className="mc-hero-photo">
              <img
                src={banners.hero}
                alt="Ambiente acadêmico Gestcorp ECA-USP"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <div className="mc-hero-fade" aria-hidden="true" />
            </div>
          </div>
        </section>

        <div className="mc-bridge" aria-label="Informações da masterclass">
          <div className="container-site">
            <div className="hero-stat-panel">
              <div className="mc-event-inner">
                <ul className="mc-event-grid">
                  {eventFacts.map((item) => (
                    <li key={item.label} className="mc-event-item">
                      <span className="mc-event-icon" aria-hidden="true">
                        <Icon icon={item.icon} size={20} strokeWidth={1.7} />
                      </span>
                      <span className="mc-event-label">{item.label}</span>
                      <span className="mc-event-value">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <section
          id="sobre-a-aula"
          className="mc-explore"
          aria-labelledby="sobre-a-aula-title"
        >
          <div className="container-site">
            <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-blue uppercase">
                  A masterclass
                </p>
                <h2 id="sobre-a-aula-title" className="text-title-md mt-4 text-blue-deep">
                  O que a aula vai explorar
                </h2>
              </div>

              <p className="text-[1.0625rem] leading-relaxed text-graphite-muted md:text-lg lg:col-span-7">
                Publicar com frequência faz uma liderança ser vista. Isso não quer dizer que ela
                seja lida como referência no assunto em que atua. A masterclass parte dessa
                diferença e da análise que Renata fez de dez perfis de executivos Top Voices para
                uma participação na Mega Brasil.
              </p>
            </div>

            <ul className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
              {explorationTopics.map((topic, index) => (
                <li key={topic} className="mc-topic-card">
                  <span className="mc-topic-badge" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-5 text-[1.0625rem] leading-relaxed font-medium text-blue-deep">
                    {topic}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mc-audience-band flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-10">
              <p className="max-w-3xl text-[1.0625rem] leading-relaxed text-blue-deep">
                A aula foi pensada para quem atua em Comunicação Corporativa, Relações Públicas,
                reputação, marca, assessoria e comunicação de liderança, e para gestores que cuidam
                da presença pública de executivos.
              </p>
              <Button href="#inscricao" size="lg" className="shrink-0 group/cta">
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
        </section>

        <section id="palestrante" className="mc-speaker" aria-labelledby="palestrante-title">
          <div className="container-site">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <div className="mc-speaker-frame">
                  <div className="mc-speaker-photo">
                    <img
                      src={renataBinottoFoto}
                      alt="Foto de Renata Binotto"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              <div className="mc-speaker-bio lg:col-span-7">
                <p className="text-xs font-semibold tracking-[0.14em] text-cream/70 uppercase">
                  Palestrante
                </p>
                <h2 id="palestrante-title" className="text-title-md mt-4 text-white">
                  Quem conduz a masterclass
                </h2>

                <div className="mt-7 h-0.5 w-12 bg-orange" aria-hidden="true" />

                <h3 className="mt-7 text-2xl font-bold tracking-[-0.03em] text-white md:text-[2rem]">
                  Renata Binotto
                </h3>

                <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/85">
                  Vice-presidente de Atendimento da FleishmanHillard Brasil. Ex-aluna do GESTCORP,
                  da turma de 2000.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="gestcorp" className="mc-gestcorp" aria-labelledby="gestcorp-title">
          <div className="container-site">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="mc-gestcorp-copy lg:col-span-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-blue uppercase">
                  Sobre a especialização
                </p>
                <h2 id="gestcorp-title" className="text-title-md mt-4 text-blue-deep">
                  Uma masterclass do GESTCORP ECA-USP
                </h2>
                <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-graphite-muted md:text-lg">
                  O GESTCORP é a especialização em Gestão Estratégica em Comunicação Organizacional
                  e Relações Públicas da Escola de Comunicações e Artes da USP. A próxima turma
                  começa em 2027, com aulas 100% presenciais no campus Butantã.
                </p>

                <div className="mt-8">
                  <Button href="/" variant="ghost" size="lg" className="group/cta">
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

              <div className="mc-gestcorp-visual lg:col-span-6">
                <div className="mc-gestcorp-photo">
                  <img
                    src={banners.uspEca}
                    alt="Campus da ECA-USP na Cidade Universitária"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="inscricao"
          className="mc-enrollment"
          aria-labelledby="mc-inscricao-title"
        >
          <div className="mc-enrollment-grid">
            <div className="mc-enrollment-aside">
              <img src={banners.turma} alt="" loading="lazy" decoding="async" aria-hidden="true" />
              <div className="enrollment-image-fade absolute inset-0" aria-hidden="true" />

              <div className="mc-enrollment-aside-content">
                <p className="text-xs font-semibold tracking-[0.14em] text-cream/75 uppercase">
                  Inscrição gratuita
                </p>
                <h2
                  id="mc-inscricao-title"
                  className="text-title-md mt-4 max-w-lg text-white md:text-display"
                >
                  Faça sua inscrição
                </h2>
                <p className="mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-cream/90">
                  Masterclass com Renata Binotto, terça-feira, 8 de dezembro, às 19h30, na sala 03
                  do CRP, ECA-USP.
                </p>

                <dl className="mt-8 grid max-w-lg grid-cols-2 gap-x-6 gap-y-5">
                  <div>
                    <dt className="text-xs font-medium text-cream/70">Data</dt>
                    <dd className="mt-1 text-base font-semibold text-white">
                      Terça-feira, 8 de dezembro
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-cream/70">Horário</dt>
                    <dd className="mt-1 text-base font-semibold text-white">19h30</dd>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <dt className="text-xs font-medium text-cream/70">Local</dt>
                    <dd className="mt-1 text-base font-semibold text-white">
                      Sala 03 do CRP, ECA-USP (Butantã)
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-cream/70">Participação</dt>
                    <dd className="mt-1 text-base font-semibold text-white">Inscrição gratuita</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="mc-enrollment-form-col">
              <div className="mc-enrollment-form-wrap">
                <div className="mc-enrollment-card rounded-2xl bg-cream-warm p-5 sm:p-6 md:p-8">
                  <MasterclassForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <MasterclassStickyCta />
      <Footer />
    </>
  )
}
