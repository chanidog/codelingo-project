import { SignUpForm } from '#/routes/_auth/-components/sign-up-form.tsx'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/sign-up')({
  component: SignUpPage,
})

function SignUpPage() {
  return <SignUpForm />
}
