import type { PropsWithChildren } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowLeftIcon } from 'lucide-react'

import { Button } from '#/components/ui/button.tsx'

export function CoursePage({ children }: PropsWithChildren) {
  return (
    <section className="mx-auto flex w-full max-w-xl flex-col gap-4">
      <Button
        variant="ghost"
        render={<Link to="/home" />}
        nativeButton={false}
        className="self-start"
      >
        <ArrowLeftIcon data-icon="inline-start" />
        Back to course
      </Button>
      {children}
    </section>
  )
}
