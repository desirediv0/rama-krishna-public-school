import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const icons = [
  {
    label: 'Facebook',
    href: site.social.facebook,
    shape: (
      <path d="M13.5 22v-9h3l.5-3.6h-3.5V7.2c0-1 .3-1.7 1.8-1.7H17V2.2c-.3 0-1.4-.2-2.700-.200-2.7 0-4.5 1.6-4.5 4.600v2.800H7V13h2.800v9z" />
    ),
  },
  {
    label: 'Instagram',
    href: site.social.instagram,
    shape: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".5" />
      </g>
    ),
  },
]

export function SocialIcons({ className }: { className?: string }) {
  return (
    <ul className={cn('flex gap-2', className)}>
      {icons.map((icon) => (
        <li key={icon.label}>
          <a
            href={icon.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={icon.label}
            className="grid size-10 place-items-center border border-white/25 transition-colors hover:bg-white hover:text-navy"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
              {icon.shape}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
