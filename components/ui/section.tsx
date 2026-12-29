import { cn } from '@/lib/utils'

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8', className)}>{children}</div>
}

export function Section({
  className,
  containerClassName,
  children,
}: {
  className?: string
  containerClassName?: string
  children: React.ReactNode
}) {
  return (
    <section className={cn('py-10 sm:py-14 lg:py-18', className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}

export function Eyebrow({
  light,
  className,
  children,
}: {
  light?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <p
      className={cn(
        'flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase',
        light ? 'text-white/80' : 'text-navy',
        className,
      )}
    >
      <span aria-hidden className="h-px w-8 bg-current" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  light,
  center,
  action,
  className,
}: {
  eyebrow: string
  title: string
  text?: string
  light?: boolean
  center?: boolean
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'mb-6 flex flex-col items-start gap-4 md:mb-8 md:flex-row md:items-end md:justify-between',
        center && 'items-center text-center md:flex-col md:items-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', center && 'flex flex-col items-center')}>
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
        <h2 className={cn('mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl', light ? 'text-white' : 'text-navy')}>
          {title}
        </h2>
        {text && (
          <p className={cn('mt-4 leading-relaxed sm:text-lg', light ? 'text-white/75' : 'text-muted')}>{text}</p>
        )}
      </div>
      {action}
    </div>
  )
}

export function Prose({ paragraphs, className }: { paragraphs: string[]; className?: string }) {
  return (
    <div className={cn('space-y-5 leading-8 text-ink/80 sm:text-lg', className)}>
      {paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </div>
  )
}

export function Notice({
  title,
  className,
  children,
}: {
  title: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('border-l-4 border-navy bg-surface p-6 sm:p-8', className)}>
      <h2 className="text-xl text-navy">{title}</h2>
      <div className="mt-2 text-sm leading-7 text-muted">{children}</div>
    </div>
  )
}
