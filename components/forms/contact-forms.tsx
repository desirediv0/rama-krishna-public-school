import { Input, Phone, Textarea } from './fields'
import { FormShell } from './form-shell'

export function ContactForm() {
  return (
    <FormShell form="contact" subject="Website message" submitLabel="Send message">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Name" name="name" autoComplete="name" required />
        <Phone label="Phone" name="mobile" required />
        <Input label="Email" name="email" type="email" autoComplete="email" wide />
        <Textarea label="Message" name="message" required />
      </div>
    </FormShell>
  )
}

export function ReferralForm() {
  return (
    <FormShell form="referral" subject="School referral" submitLabel="Send referral">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Your Name" name="name" autoComplete="name" required />
        <Phone label="Your Number" name="mobile" required />
        <Input label="Your Email" name="email" type="email" autoComplete="email" wide />
        <Input label="Referral Person’s Name" name="ref_name" required />
        <Phone label="Referral Person’s Number" name="ref_mobile" required />
        <Input label="Referral Person’s Email" name="ref_email" type="email" wide />
        <Textarea label="Your Message" name="message" />
      </div>
    </FormShell>
  )
}
