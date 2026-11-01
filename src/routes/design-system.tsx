import { createFileRoute, notFound } from '@tanstack/react-router'

import { ModeToggle } from '#/components/mode-toggle'
import { Button } from '#/components/ui/button'

export const Route = createFileRoute('/design-system')({
  beforeLoad: () => {
    if (!import.meta.env.DEV) {
      throw notFound()
    }
  },
  component: DesignSystem,
})

const colorTokens = [
  'background',
  'foreground',
  'primary',
  'secondary',
  'muted',
  'accent',
  'destructive',
  'border',
  'ring',
]

const buttonVariants = [
  'default',
  'primary',
  'primaryOutline',
  'secondary',
  'secondaryOutline',
  'outline',
  'ghost',
  'destructive',
  'destructiveOutline',
  'link',
] as const

function DesignSystem() {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-12 p-8">
      <header className="flex flex-col items-start justify-between gap-4">
        <div className="flex w-full items-center gap-2">
          <p className="text-muted-foreground flex-1 text-xs font-semibold tracking-[0.16em] uppercase">
            Dev only
          </p>
          <ModeToggle />
        </div>
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold">Design system</h1>
          <p className="text-muted-foreground">
            Typography, colors, and components. Hidden in production builds.
          </p>
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Typography</h2>
        <div className="space-y-2">
          <p className="text-4xl font-bold">Nunito Variable</p>
          <p className="text-lg">
            The quick brown fox jumps over the lazy dog.
          </p>
          <p className="text-muted-foreground text-sm">
            Sans stack: Nunito. Used for body and UI.
          </p>
          <p className="font-mono text-sm">
            const mono = 'JetBrains Mono Variable'
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Colors</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {colorTokens.map((token) => (
            <div key={token} className="space-y-2">
              <div
                className="border-border h-12 w-full rounded-md border"
                style={{ backgroundColor: `var(--${token})` }}
              />
              <p className="text-muted-foreground font-mono text-xs">{token}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Buttons</h2>
        <div className="flex flex-wrap items-center gap-3">
          {buttonVariants.map((variant) => (
            <Button key={variant} variant={variant}>
              {variant}
            </Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="xs">Extra small</Button>
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>
    </main>
  )
}
