import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

/** Repeats a list until it has at least `min` entries, so a looping marquee never shows a gap. */
export function repeatTo<T>(items: T[], min: number) {
  if (items.length === 0) return items
  return Array.from({ length: Math.ceil(min / items.length) }, () => items).flat()
}
