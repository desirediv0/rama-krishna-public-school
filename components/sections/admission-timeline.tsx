import { cn } from '@/lib/utils'

/** Numbered steps on a line; alternates sides on desktop. */
export function AdmissionTimeline({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="relative space-y-6 before:absolute before:inset-y-0 before:left-5 before:w-px before:bg-navy/20 md:before:left-1/2">
      {steps.map((step, index) => (
        <li key={step.title} data-reveal className="relative pl-16 md:grid md:grid-cols-2 md:pl-0">
          <span className="absolute top-3 left-0 grid size-10 place-items-center rounded-full bg-navy font-serif text-white ring-4 ring-white md:left-1/2 md:-translate-x-1/2">
            {index + 1}
          </span>
          <div className={cn('bg-surface p-5', index % 2 ? 'md:col-start-2 md:ml-10' : 'md:mr-10 md:text-right')}>
            <h3 className="text-xl text-navy">{step.title}</h3>
            <p className="mt-2 text-sm leading-7 text-ink/75">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
