import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const variants = {
  primary: 'bg-navy text-white hover:bg-navy-dark',
  light: 'bg-white text-navy hover:bg-surface',
  outline: 'border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white',
  ghostLight: 'border border-white/40 text-white hover:bg-white hover:text-navy',
}

type Variant = keyof typeof variants

export const buttonClass = (variant: Variant = 'primary', className?: string) =>
  cn(
    'group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm px-6 text-sm font-bold transition-colors duration-300 disabled:opacity-60',
    variants[variant],
    className,
  )

type LinkProps = { href: string; className?: string; children: React.ReactNode }

export function ButtonLink({ href, variant, className, children }: LinkProps & { variant?: Variant }) {
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

export function TextLink({ href, className, children }: LinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group inline-flex items-center gap-2 border-b border-navy/30 pb-1 text-sm font-bold text-navy hover:border-navy',
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  )
}
