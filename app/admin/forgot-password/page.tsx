import Link from 'next/link'
import { AuthShell } from '@/components/admin/auth-shell'
import { ResetForm } from '@/components/admin/reset-form'

export const metadata = { title: 'Forgot password' }

export default function Page() {
  return (
    <AuthShell title="Forgot password" text="We will email you a link to set a new password.">
      <ResetForm />
      <p className="mt-6 text-center text-sm">
        <Link href="/admin/login" className="font-semibold text-peacock hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthShell>
  )
}
