import { createFileRoute, notFound } from '@tanstack/react-router'

import { ModeToggle } from '#/components/mode-toggle'
import { Avatar, AvatarFallback } from '#/components/ui/avatar'
import { Button } from '#/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldSeparator,
} from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import { Separator } from '#/components/ui/separator'
import { Skeleton } from '#/components/ui/skeleton'
import { Spinner } from '#/components/ui/spinner'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '#/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu.tsx'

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

const sidebarColorTokens = [
  'sidebar',
  'sidebar-foreground',
  'sidebar-primary',
  'sidebar-primary-foreground',
  'sidebar-accent',
  'sidebar-accent-foreground',
  'sidebar-border',
  'sidebar-ring',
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
        <h3 className="text-lg font-medium">Sidebar</h3>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {sidebarColorTokens.map((token) => (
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

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Spinner</h2>
        <div className="flex flex-wrap items-center gap-6">
          <Spinner />
          <Spinner className="size-6" />
          <Spinner className="size-8" />
          <Spinner className="text-primary size-6" />
          <Spinner className="text-muted-foreground size-6" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button disabled>
            <Spinner />
            Loading
          </Button>
          <Button variant="outline" disabled>
            <Spinner />
            Loading
          </Button>
          <Button variant="secondary" size="sm" disabled>
            <Spinner />
            Please wait
          </Button>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Dropdown</h2>
        <div className="flex flex-wrap items-start gap-6">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Default
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>My account</DropdownMenuLabel>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
              <DropdownMenuItem disabled>Disabled</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Labels</h2>
        <div className="space-y-3">
          <Label htmlFor="design-system-label">Email</Label>
          <Label className="text-muted-foreground">Muted label</Label>
          <Label data-disabled="true" className="opacity-50">
            Disabled label
          </Label>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Inputs</h2>
        <div className="grid max-w-md gap-3">
          <Input placeholder="Default input" />
          <Input placeholder="Disabled input" disabled />
          <Input placeholder="Invalid input" aria-invalid="true" />
          <Input type="email" placeholder="you@example.com" />
          <Input type="password" placeholder="Password" />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Fields</h2>
        <div className="max-w-md space-y-6">
          <Field>
            <FieldLabel htmlFor="design-system-field">Email</FieldLabel>
            <Input
              id="design-system-field"
              type="email"
              placeholder="m@example.com"
            />
            <FieldDescription>
              We&apos;ll never share your email.
            </FieldDescription>
          </Field>

          <Field data-invalid="true">
            <FieldLabel htmlFor="design-system-field-invalid">
              Password
            </FieldLabel>
            <Input
              id="design-system-field-invalid"
              type="password"
              aria-invalid="true"
            />
            <FieldError>Password must be at least 8 characters.</FieldError>
          </Field>

          <Field orientation="horizontal">
            <FieldLabel htmlFor="design-system-field-horizontal">
              Handle
            </FieldLabel>
            <Input id="design-system-field-horizontal" placeholder="chani" />
          </Field>

          <FieldSeparator>Or</FieldSeparator>

          <FieldSeparator />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Avatar</h2>
        <div className="flex flex-wrap items-center gap-4">
          <Avatar>
            <AvatarFallback>CL</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>LG</AvatarFallback>
          </Avatar>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Skeleton</h2>
        <div className="max-w-md space-y-3">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-1/3" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Tooltip</h2>
        <TooltipProvider>
          <div className="flex flex-wrap items-center gap-3">
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" />}>
                Hover me
              </TooltipTrigger>
              <TooltipContent>Tooltip content</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" />}>
                Right side
              </TooltipTrigger>
              <TooltipContent side="right">Appears on the right</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Separators</h2>
        <div className="max-w-md space-y-4">
          <Separator />
          <div className="flex h-16 items-center gap-4">
            <span className="text-sm">Above</span>
            <Separator orientation="vertical" />
            <span className="text-sm">Below</span>
          </div>
        </div>
      </section>
    </main>
  )
}
