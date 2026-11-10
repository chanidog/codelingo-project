import { SignInForm } from '#/routes/_auth/-components/sign-in-form.tsx'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/sign-in')({
  component: SignInPage,
})

function SignInPage() {
  return <SignInForm />
}
