'use client'

// The only place that stores form data. It uses this browser's localStorage for now;
// when a database is added, replace the bodies of these functions with API calls.
import { useSyncExternalStore } from 'react'
import type { FormId } from './forms'

export type Submission = {
  id: string
  form: FormId
  createdAt: string
  read: boolean
  fields: { label: string; value: string }[]
}

const KEY = 'rkps-submissions'
const CHANGED = 'rkps-submissions-changed'
const none: Submission[] = []

let cachedText = ''
let cached = none

function read(): Submission[] {
  try {
    const text = localStorage.getItem(KEY) ?? '[]'
    if (text !== cachedText) {
      cachedText = text
      cached = JSON.parse(text) as Submission[]
    }
    return cached
  } catch {
    return none
  }
}

function write(items: Submission[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items.slice(0, 500)))
    window.dispatchEvent(new Event(CHANGED))
  } catch {
    // Storage can be full or blocked; the form itself must keep working.
  }
}

/** Label and value of every filled field of a form. */
export function readFields(form: HTMLFormElement): Submission['fields'] {
  return Array.from(form.elements).flatMap((element) => {
    const field = element as HTMLInputElement
    if (field.type === 'checkbox' && !field.checked) return []
    let label = field.labels?.[0]?.textContent?.replace('*', '').trim()
    if (!label || !field.value) return []
    const parent = /^(father|mother)/.exec(field.name)?.[1]
    if (parent && !label.toLowerCase().includes(parent))
      label = `${parent === 'father' ? 'Father' : 'Mother'}: ${label}`
    let value = field.type === 'checkbox' ? 'Yes' : field.value
    // The full Aadhaar number is never kept.
    if (field.name === 'aadharCardNo') value = `XXXX XXXX ${value.replace(/\D/g, '').slice(-4)}`
    return [{ label, value }]
  })
}

export function saveSubmission(form: FormId, fields: Submission['fields']) {
  const item = { id: crypto.randomUUID(), form, createdAt: new Date().toISOString(), read: false, fields }
  write([item, ...read()])
}

export const markRead = (id: string) => write(read().map((item) => (item.id === id ? { ...item, read: true } : item)))

export const removeSubmission = (id: string) => write(read().filter((item) => item.id !== id))

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGED, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CHANGED, onChange)
    window.removeEventListener('storage', onChange)
  }
}

export const useSubmissions = () => useSyncExternalStore(subscribe, read, () => none)
