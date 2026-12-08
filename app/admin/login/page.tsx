import { AuthShell } from '@/components/admin/auth-shell'
import { LoginForm } from '@/components/admin/login-form'

export const metadata = { title: 'Sign in' }

export default function Page() {
  return (
    <AuthShell title="Admin sign in" text="Enter your email and password to continue.">
      <LoginForm />
    </AuthShell>
  )
}
