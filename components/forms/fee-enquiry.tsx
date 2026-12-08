'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { buttonClass } from '@/components/ui/button'
import { useModal } from '@/components/ui/use-modal'
import { classOptions } from '@/lib/site'
import { Input, Phone, Select } from './fields'
import { FormShell } from './form-shell'

/** Popup that asks for name, class and phone when the Fee Structure page opens. */
export function FeeEnquiry() {
  const [open, setOpen] = useState(false)
  const ref = useModal(open)

  useEffect(() => setOpen(true), [])

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={buttonClass('primary', 'mt-8')}>
        Get fee details
      </button>
      <dialog
        ref={ref}
        onClose={() => setOpen(false)}
        aria-labelledby="fee-title"
        className="m-auto w-[min(28rem,92vw)] bg-white backdrop:bg-navy-dark/70"
      >
        <div className="flex items-center justify-between gap-4 bg-peacock px-5 py-4 text-white">
          <h2 id="fee-title" className="text-xl">
            Fee Structure Enquiry
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="grid size-10 shrink-0 place-items-center border border-white/40"
          >
            <X aria-hidden />
          </button>
        </div>
        <FormShell form="fee-enquiry" subject="Fee structure enquiry" submitLabel="Submit">
          <div className="grid gap-4">
            <Input label="Name" name="name" autoComplete="name" required />
            <Select label="Class" name="class" options={classOptions} required />
            <Phone label="Phone No." name="phone" required />
          </div>
        </FormShell>
      </dialog>
    </>
  )
}
