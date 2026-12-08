import { cn } from '@/lib/utils'

const control =
  'border-line focus:border-navy focus:ring-navy/20 min-h-12 w-full min-w-0 rounded-sm border bg-white px-3.5 py-2.5 text-sm outline-none focus:ring-2 user-invalid:border-red-600'

type Common = { label: string; name: string; required?: boolean; wide?: boolean; hint?: string }

function Wrapper({ label, name, required, wide, hint, children }: Common & { children: React.ReactNode }) {
  return (
    <div className={cn('min-w-0', wide && 'sm:col-span-2')}>
      <label htmlFor={name} className="mb-1.5 block text-xs font-bold text-navy">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {children}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  )
}

export function Input({ label, wide, hint, ...props }: Common & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Wrapper label={label} name={props.name} required={props.required} wide={wide} hint={hint}>
      <input id={props.name} maxLength={200} className={control} {...props} />
    </Wrapper>
  )
}

export function Phone(props: Common) {
  return (
    <Input
      {...props}
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      pattern="(\+91 ?)?[6-9][0-9]{9}"
      title="Enter a valid 10-digit mobile number"
      placeholder="10-digit mobile number"
    />
  )
}

export function Textarea({
  label,
  wide = true,
  hint,
  ...props
}: Common & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Wrapper label={label} name={props.name} required={props.required} wide={wide} hint={hint}>
      <textarea id={props.name} rows={4} maxLength={1500} className={control} {...props} />
    </Wrapper>
  )
}

export function Select({
  label,
  wide,
  hint,
  options,
  ...props
}: Common & { options: string[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Wrapper label={label} name={props.name} required={props.required} wide={wide} hint={hint}>
      <select id={props.name} defaultValue="" className={control} {...props}>
        <option value="" disabled>
          Select
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Wrapper>
  )
}
