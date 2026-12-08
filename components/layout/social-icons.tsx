import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const icons = [
  {
    label: 'Facebook',
    href: site.social.facebook,
    color: 'bg-[#3b5998]',
    shape: (
      <path d="M13.5 22v-9h3l.5-3.6h-3.5V7.2c0-1 .3-1.7 1.8-1.7H17V2.2c-.3 0-1.4-.2-2.700-.200-2.7 0-4.5 1.6-4.5 4.600v2.800H7V13h2.800v9z" />
    ),
  },
  {
    label: 'Instagram',
    href: site.social.instagram,
    color: 'bg-linear-to-tr from-[#f58529] via-[#dd2a7b] to-[#515bd4]',
    shape: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".5" />
      </g>
    ),
  },
  {
    label: 'YouTube',
    href: site.social.youtube,
    color: 'bg-[#e60000]',
    shape: (
      <path
        fillRule="evenodd"
        d="M23 7.5a3 3 0 0 0-2.1-2.1C19 4.9 12 4.9 12 4.9s-7 0-8.9.5A3 3 0 0 0 1 7.5 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.5 31 31 0 0 0-.5-4.5zM9.7 15.1V8.9l6 3.1z"
      />
    ),
  },
]

export function SocialIcons({ className, small }: { className?: string; small?: boolean }) {
  return (
    <ul className={cn('flex gap-2', className)}>
      {icons.map((icon) => (
        <li key={icon.label}>
          <a
            href={icon.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={icon.label}
            className={cn(
              'grid place-items-center text-white transition hover:-translate-y-0.5 hover:brightness-110',
              small ? 'size-7' : 'size-10',
              icon.color,
            )}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className={small ? 'size-4' : 'size-5'} aria-hidden>
              {icon.shape}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Social dock floating at the left edge of every public page (never in the admin panel). */
export function FloatingSocial() {
  return (
    <ul
      aria-label="Follow us"
      className="fixed top-1/2 left-3 z-30 hidden -translate-y-1/2 space-y-2 rounded-full bg-white/90 p-1.5 shadow-lg ring-1 ring-black/5 backdrop-blur md:block print:hidden"
    >
      {icons.map((icon) => (
        <li key={icon.label}>
          <a
            href={icon.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={icon.label}
            className={cn(
              'group relative grid size-10 place-items-center rounded-full text-white transition hover:scale-110',
              icon.color,
            )}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-5" aria-hidden>
              {icon.shape}
            </svg>
            <span
              aria-hidden
              className="pointer-events-none absolute left-full ml-4 -translate-x-1 rounded-md bg-navy px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white opacity-0 shadow-md transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            >
              {icon.label}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
