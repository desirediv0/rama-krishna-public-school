'use client'

import { buttonClass } from '@/components/ui/button'
import { classOptions } from '@/lib/site'
import { readFields, saveSubmission } from '@/lib/submissions'
import { Input, Phone, Select, Textarea } from './fields'

const enclosures = ['Birth Certificate', 'Aadhaar Card (parent and child)', 'Passport Photograph']

const parents = [
  { prefix: 'father', label: 'Father / Guardian', required: true },
  { prefix: 'mother', label: 'Mother / Guardian', required: false },
]

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="mb-8 border-b border-line pb-8">
      <legend className="mb-5 font-serif text-xl text-navy">{title}</legend>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  )
}

/** Fields match the admission form on the school's previous website. */
export function AdmissionForm() {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        saveSubmission('admission-form', readFields(event.currentTarget))
        window.print()
      }}
      className="bg-surface p-5 sm:p-8 print:bg-white print:p-0"
    >
      <p className="mb-6 hidden font-serif text-2xl text-navy print:block">
        Rama Krishna Public School — Admission Form
      </p>
      <Group title="Admission sought">
        <Select label="Class" name="class" options={classOptions} required />
        <Input label="Date of application" name="date" type="date" required />
      </Group>

      <Group title="A. Information of child">
        <Input label="First Name" name="firstName" required />
        <Input label="Middle Name" name="middleName" />
        <Input label="Last Name" name="lastName" />
        <Select label="Gender" name="gender" options={['Male', 'Female', 'Other']} required />
        <Input label="Date of Birth" name="dateOfBirth" type="date" required />
        <Input
          label="Aadhaar Card No."
          name="aadharCardNo"
          inputMode="numeric"
          pattern="[0-9]{4} ?[0-9]{4} ?[0-9]{4}"
          title="12-digit Aadhaar number"
          required
        />
        <Input label="Blood Group" name="bloodGroup" required />
        <Input label="Religion" name="religion" required />
        <Input label="Caste" name="caste" required />
        <Input label="Nationality" name="nationality" required />
        <Select label="Community" name="community" options={['General', 'OBC', 'SC/ST', 'Other']} required wide />
        <Textarea label="Residential Address" name="residentialAddress" required />
        <Textarea label="Correspondence Address" name="correspondenceAddress" required />
      </Group>

      <Group title="B. Information of family">
        {parents.map(({ prefix, label, required }) => (
          <div key={prefix} className="grid content-start gap-5">
            <h3 className="font-bold text-navy">{label}</h3>
            <Input label={`${label} Name`} name={`${prefix}Name`} required />
            <Input label="Educational Qualification" name={`${prefix}Qualification`} />
            <Input label="Occupation" name={`${prefix}Occupation`} />
            <Input label="Annual Income" name={`${prefix}AnnualIncome`} inputMode="numeric" />
            <Phone label={`${label} Mobile No.`} name={`${prefix}Contact`} required={required} />
            <Input label="Email" name={`${prefix}Email`} type="email" />
          </div>
        ))}
      </Group>

      <Group title="C. Enclosures (attach copies)">
        {enclosures.map((item) => (
          <label key={item} className="flex items-center gap-3 text-sm text-ink/80">
            <input type="checkbox" className="size-4 shrink-0 accent-navy" />
            {item}
          </label>
        ))}
      </Group>

      <fieldset>
        <legend className="mb-4 font-serif text-xl text-navy">Declaration</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="I / We (name)" name="we" required />
          <Input label="and (name)" name="_and" />
        </div>
        <label className="mt-5 flex items-start gap-3 text-sm text-ink/80">
          <input type="checkbox" required className="mt-1 size-4 shrink-0 accent-navy" />I / We declare that the
          information given above is correct, and consent to the school using it to process this admission.
        </label>
      </fieldset>
      <p className="mt-16 hidden justify-between text-sm print:flex">
        <span>Date: ____________</span>
        <span>Parent’s signature: ______________________</span>
      </p>
      <button type="submit" className={buttonClass('primary', 'mt-6 w-full sm:w-auto print:hidden')}>
        Print / Save as PDF
      </button>
      <p className="mt-3 text-xs text-muted print:hidden">
        Fill the form, print it and submit it at the school office with the documents.
      </p>
    </form>
  )
}
