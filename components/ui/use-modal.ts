'use client'

import { useEffect, useRef } from 'react'

/** Opens a native <dialog> as a modal: focus trap, Escape and focus return come from the browser. */
export function useModal(open: boolean) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !open) return
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = ''
    }
  }, [open])

  return ref
}
