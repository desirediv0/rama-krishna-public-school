import { classOptions } from '@/lib/site'
import { Input, Phone, Select, Textarea } from './fields'
import { FormShell } from './form-shell'

export function EnquiryForm() {
  return (
    <FormShell form="admission-enquiry" subject="Admission enquiry" submitLabel="Send enquiry">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Parent Name" name="parent_name" autoComplete="name" required />
        <Input label="Student Name" name="student_name" required />
        <Phone label="Phone Number" name="mobile" required />
        <Input label="Email" name="email" type="email" autoComplete="email" />
        <Select label="Applying for Class" name="class_applied" options={classOptions} required wide />
        <Textarea label="Message" name="message" />
      </div>
    </FormShell>
  )
}
