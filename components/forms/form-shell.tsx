'use client'

import { useState } from 'react'
import { CircleCheck } from '@/components/ui/color-icons'
import { buttonClass } from '@/components/ui/button'
import { site } from '@/lib/site'

/** Label and value of every filled field, one per line. */
function toText(form: HTMLFormElement) {
  return Array.from(form.elements)
    .flatMap((element) => {
      const field = element as HTMLInputElement
      const label = field.labels?.[0]?.textContent?.replace('*', '').trim()
      return label && field.value ? [`${label}: ${field.value}`] : []
    })
    .join('\n')
}

/** The site is static: submitting opens the visitor's email app with the details filled in. */
export function FormShell({
  subject,
  submitLabel,
  children,
}: {
  subject: string
  submitLabel: string
  children: React.ReactNode
}) {
  const [status, setStatus] = useState<'idle' | 'invalid' | 'opened'>('idle')

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body = toText(event.currentTarget)
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('opened')
  }

  return (
    <form onSubmit={submit} onInvalid={() => setStatus('invalid')} className="bg-surface p-5 sm:p-8">
      {children}
      {status === 'invalid' && (
        <p role="alert" className="mt-5 border border-red-300 bg-red-50 p-4 text-sm text-red-800">
          Please fill the highlighted fields correctly.
        </p>
      )}
      <button type="submit" className={buttonClass('primary', 'mt-6 w-full sm:w-auto')}>
        {submitLabel}
      </button>
      <p className="mt-3 text-xs text-muted">This opens your email app. Press Send there to reach the school.</p>
      {status === 'opened' && (
        <p role="status" className="mt-4 flex gap-3 border border-line bg-white p-4 text-sm">
          <CircleCheck aria-hidden className="size-5 shrink-0 text-peacock" />
          <span>
            Your email draft is ready. If no email app opened, write to {site.email} or call {site.phones[1]}.
          </span>
        </p>
      )}
    </form>
  )
}
