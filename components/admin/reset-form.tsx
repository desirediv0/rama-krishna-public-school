'use client'

import { useState } from 'react'
import { Button } from '@/components/admin/ui/button'
import { Input } from '@/components/admin/ui/input'
import { Label } from '@/components/admin/ui/label'

export function ResetForm() {
  const [tried, setTried] = useState(false)

  return (
    <form
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault()
        setTried(true)
      }}
    >
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required className="h-11 bg-white" />
      </div>
      <Button type="submit" className="h-11 w-full">
        Send reset link
      </Button>
      {tried && (
        <p role="status" className="text-center text-sm text-muted-foreground">
          Password reset will work once the backend is connected. No email has been sent.
        </p>
      )}
    </form>
  )
}
