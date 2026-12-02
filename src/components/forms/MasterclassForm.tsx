import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { captureAttribution, submitCrmLead } from '@/lib/crm'

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

interface MasterclassFormValues {
  nome: string
  email: string
  whatsapp: string
  interesseEspecializacao: 'sim' | 'nao' | ''
  autorizacaoDados: boolean
  comunicacoes: boolean
}

interface MasterclassFormErrors {
  nome?: string
  email?: string
  whatsapp?: string
  autorizacaoDados?: string
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phoneRegex = /^[\d\s()+-]{10,20}$/

function createInitialValues(): MasterclassFormValues {
  return {
    nome: '',
    email: '',
    whatsapp: '',
    interesseEspecializacao: '',
    autorizacaoDados: false,
    comunicacoes: false,
  }
}

function validate(values: MasterclassFormValues): MasterclassFormErrors {
  const errors: MasterclassFormErrors = {}

  if (!values.nome.trim() || values.nome.trim().length < 3) {
    errors.nome = 'Informe seu nome completo.'
  }

  if (!values.email.trim() || !emailRegex.test(values.email.trim())) {
    errors.email = 'Informe um e-mail válido.'
  }

  const digits = values.whatsapp.replace(/\D/g, '')
  if (!values.whatsapp.trim() || !phoneRegex.test(values.whatsapp.trim()) || digits.length < 10) {
    errors.whatsapp = 'Informe um WhatsApp válido com DDD.'
  }

  if (!values.autorizacaoDados) {
    errors.autorizacaoDados =
      'Autorize o uso dos seus dados para concluir a inscrição na masterclass.'
  }

  return errors
}

export function MasterclassForm() {
  const [values, setValues] = useState<MasterclassFormValues>(() => createInitialValues())
  const [errors, setErrors] = useState<MasterclassFormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [serverError, setServerError] = useState('')
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const successRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    captureAttribution()
  }, [])

  useEffect(() => {
    if (status === 'success') {
      successRef.current?.focus()
    }
  }, [status])

  function updateField<K extends keyof MasterclassFormValues>(
    key: K,
    value: MasterclassFormValues[K],
  ) {
    setValues((prev) => {
      const next = { ...prev, [key]: value }
      if (Object.keys(touched).length > 0) {
        setErrors(validate(next))
      }
      return next
    })
    if (status === 'error') {
      setStatus('idle')
    }
    setServerError('')
  }

  function handleBlur(field: keyof MasterclassFormValues) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors(validate(values))
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({
      nome: true,
      email: true,
      whatsapp: true,
      autorizacaoDados: true,
    })

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      return
    }

    setStatus('loading')
    setServerError('')

    // Mesma integração do formulário do site principal (CRM Mais Alunos, "Fale com a Secretaria").
    const result = await submitCrmLead({
      nome: values.nome,
      email: values.email,
      whatsapp: values.whatsapp,
      consentimento: values.autorizacaoDados,
      comunicacoes: values.comunicacoes,
    })
    if (result.ok) {
      setValues(createInitialValues())
      setErrors({})
      setTouched({})
      setStatus('success')
    } else {
      setServerError(result.error)
      setStatus('error')
    }
  }

  function handleReset() {
    setValues(createInitialValues())
    setErrors({})
    setTouched({})
    setServerError('')
    setStatus('idle')
  }

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="mc-success-panel py-4 text-center focus:outline-none sm:py-6"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50">
          <CheckCircle2 className="h-7 w-7 text-emerald-700" aria-hidden="true" />
        </div>

        <h3 className="text-2xl font-bold tracking-[-0.03em] text-blue-deep">
          Inscrição confirmada
        </h3>

        <p className="mt-3 text-[0.9375rem] leading-relaxed text-graphite-muted">
          Nos vemos na terça-feira, 8 de dezembro, às 19h30, na sala 03 do CRP, na ECA-USP. Você vai
          receber a confirmação por e-mail e WhatsApp e um lembrete na véspera.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
          <a href="/" className="mc-btn mc-btn--primary">
            Conheça a especialização
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button type="button" onClick={handleReset} className="mc-btn mc-btn--outline">
            Fazer outra inscrição
          </button>
        </div>
      </div>
    )
  }

  const fieldClass =
    'w-full min-h-11 rounded-lg border border-[#dce3ee] bg-white px-3.5 py-2.5 text-[0.9375rem] text-graphite transition-colors placeholder:text-graphite-muted/60 focus:border-[#f66403] focus:outline-none'
  const labelClass = 'mb-1.5 block text-[0.8125rem] font-semibold text-blue-deep'

  return (
    <form onSubmit={handleSubmit} noValidate className="mc-form space-y-4" aria-describedby="mc-form-status">
      <div>
        <label htmlFor="mc-nome" className={labelClass}>
          Nome completo
        </label>
        <input
          id="mc-nome"
          name="nome"
          type="text"
          autoComplete="name"
          placeholder="Seu nome completo"
          className={fieldClass}
          value={values.nome}
          onChange={(e) => updateField('nome', e.target.value)}
          onBlur={() => handleBlur('nome')}
          aria-invalid={touched.nome && !!errors.nome}
          aria-describedby={touched.nome && errors.nome ? 'mc-nome-error' : undefined}
        />
        {touched.nome && errors.nome && (
          <p id="mc-nome-error" className="mt-1.5 text-xs font-medium text-orange-dark" role="alert">
            {errors.nome}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="mc-email" className={labelClass}>
          E-mail
        </label>
        <input
          id="mc-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="voce@empresa.com.br"
          className={fieldClass}
          value={values.email}
          onChange={(e) => updateField('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          aria-invalid={touched.email && !!errors.email}
          aria-describedby={touched.email && errors.email ? 'mc-email-error' : undefined}
        />
        {touched.email && errors.email && (
          <p id="mc-email-error" className="mt-1.5 text-xs font-medium text-orange-dark" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="mc-whatsapp" className={labelClass}>
          WhatsApp com DDD
        </label>
        <input
          id="mc-whatsapp"
          name="whatsapp"
          type="tel"
          autoComplete="tel"
          placeholder="(11) 90000-0000"
          className={fieldClass}
          value={values.whatsapp}
          onChange={(e) => updateField('whatsapp', e.target.value)}
          onBlur={() => handleBlur('whatsapp')}
          aria-invalid={touched.whatsapp && !!errors.whatsapp}
          aria-describedby={touched.whatsapp && errors.whatsapp ? 'mc-whatsapp-error' : undefined}
        />
        {touched.whatsapp && errors.whatsapp && (
          <p id="mc-whatsapp-error" className="mt-1.5 text-xs font-medium text-orange-dark" role="alert">
            {errors.whatsapp}
          </p>
        )}
      </div>

      <fieldset className="pt-1">
        <legend className="mb-2 text-[0.8125rem] leading-snug font-semibold text-blue-deep">
          Você gostaria de receber informações sobre a especialização presencial do GESTCORP?
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            { value: 'sim' as const, label: 'Sim, quero conhecer' },
            { value: 'nao' as const, label: 'Agora não' },
          ].map((option) => {
            const checked = values.interesseEspecializacao === option.value
            return (
              <label
                key={option.value}
                className={[
                  'mc-radio-option',
                  checked ? 'mc-radio-option--checked' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <input
                  type="radio"
                  name="interesseEspecializacao"
                  value={option.value}
                  checked={checked}
                  onChange={() => updateField('interesseEspecializacao', option.value)}
                  className="h-4 w-4 shrink-0 accent-[#f66403]"
                />
                <span>{option.label}</span>
              </label>
            )
          })}
        </div>
      </fieldset>

      <div className="space-y-2.5 pt-1">
        <div>
          <label className="mc-checkbox-label">
            <input
              type="checkbox"
              name="autorizacaoDados"
              className="mt-0.5 h-4 w-4 shrink-0 rounded-none accent-[#f66403]"
              checked={values.autorizacaoDados}
              onChange={(e) => updateField('autorizacaoDados', e.target.checked)}
              onBlur={() => handleBlur('autorizacaoDados')}
              aria-invalid={touched.autorizacaoDados && !!errors.autorizacaoDados}
              aria-required="true"
            />
            <span className="min-w-0 text-pretty">
              Autorizo o uso dos meus dados para a inscrição e o envio de informações sobre a
              masterclass.
            </span>
          </label>
          {touched.autorizacaoDados && errors.autorizacaoDados && (
            <p className="mt-1.5 text-xs font-medium text-orange-dark" role="alert">
              {errors.autorizacaoDados}
            </p>
          )}
        </div>

        <div>
          <label className="mc-checkbox-label">
            <input
              type="checkbox"
              name="comunicacoes"
              className="mt-0.5 h-4 w-4 shrink-0 rounded-none accent-[#f66403]"
              checked={values.comunicacoes}
              onChange={(e) => updateField('comunicacoes', e.target.checked)}
            />
            <span className="min-w-0 text-pretty">
              Quero receber comunicações do GESTCORP ECA-USP sobre próximas aulas e sobre a
              especialização.
            </span>
          </label>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-graphite-muted">
        Consulte nossa{' '}
        <a
          href="/politica-de-privacidade"
          className="font-semibold text-blue-deep underline underline-offset-2 hover:text-[#f66403]"
        >
          Política de Privacidade
        </a>{' '}
        para saber como tratamos seus dados.
      </p>

      <div className="pt-1">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="mc-btn mc-btn--primary mc-btn--full"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Enviando…</span>
            </>
          ) : (
            'Quero me inscrever'
          )}
        </button>
      </div>

      <div id="mc-form-status" className="text-xs leading-relaxed text-graphite-muted" role="status" aria-live="polite">
        {status === 'error' && (
          <p className="font-medium text-orange-dark">
            {serverError || 'Revise os campos destacados antes de continuar.'}
          </p>
        )}
      </div>
    </form>
  )
}
