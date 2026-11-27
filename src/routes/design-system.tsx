import { createFileRoute, notFound } from '@tanstack/react-router'
import {
  CheckIcon,
  FolderOpenIcon,
  HomeIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
  SettingsIcon,
  UserIcon,
} from 'lucide-react'

import { ModeToggle } from '#/components/mode-toggle'
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from '#/components/ui/avatar'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '#/components/ui/dropdown-menu.tsx'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '#/components/ui/empty'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldSeparator,
} from '#/components/ui/field'
import { Input } from '#/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupTextarea,
} from '#/components/ui/input-group'
import { Label } from '#/components/ui/label'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '#/components/ui/popover.tsx'
import { ScrollArea } from '#/components/ui/scroll-area'
import { Separator } from '#/components/ui/separator'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '#/components/ui/sheet'
import { Skeleton } from '#/components/ui/skeleton'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from '#/components/ui/sidebar'
import { Spinner } from '#/components/ui/spinner'
import { Textarea } from '#/components/ui/textarea'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '#/components/ui/tooltip.tsx'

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
  'card',
  'card-foreground',
  'popover',
  'popover-foreground',
  'primary',
  'primary-foreground',
  'secondary',
  'secondary-foreground',
  'lesson-locked',
  'lesson-locked-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'destructive',
  'destructive-foreground',
  'border',
  'input',
  'ring',
  'chart-1',
  'chart-2',
  'chart-3',
  'chart-4',
  'chart-5',
  'sidebar',
  'sidebar-foreground',
  'sidebar-primary',
  'sidebar-primary-foreground',
  'sidebar-accent',
  'sidebar-accent-foreground',
  'sidebar-border',
  'sidebar-ring',
] as const

const buttonVariants = [
  'default',
  'primary',
  'primary-outline',
  'secondary',
  'secondary-outline',
  'locked',
  'outline',
  'ghost',
  'destructive',
  'destructive-outline',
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
        <div className="flex flex-wrap items-end gap-4">
          {(['icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const).map((size) => (
            <div key={size} className="flex flex-col items-center gap-2">
              <Button size={size} aria-label={`${size} icon button`}>
                <PlusIcon />
              </Button>
              <span className="text-muted-foreground font-mono text-xs">
                {size}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Badges</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="locked">Locked</Badge>
          <Badge variant="destructive">Destructive</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="ghost">Ghost</Badge>
          <Badge variant="link">Link</Badge>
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
        <h2 className="text-2xl font-semibold">Tooltips</h2>
        <TooltipProvider>
          <div className="flex flex-wrap items-center gap-3">
            <Tooltip>
              <TooltipTrigger render={<Button variant="outline" />}>
                Hover me
              </TooltipTrigger>
              <TooltipContent>Helpful tooltip</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger
                render={<Button variant="ghost" size="icon" />}
                aria-label="Settings"
              >
                <SettingsIcon />
              </TooltipTrigger>
              <TooltipContent side="right">Settings</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Popover</h2>
        <Popover>
          <PopoverTrigger render={<Button variant="outline" />}>
            Open popover
          </PopoverTrigger>
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>Popover title</PopoverTitle>
              <PopoverDescription>
                Supporting text explains the popover content.
              </PopoverDescription>
            </PopoverHeader>
            <Button className="w-full">Action</Button>
          </PopoverContent>
        </Popover>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Sheet</h2>
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>
            Open sheet
          </SheetTrigger>
          <SheetContent side="right">
            <SheetHeader>
              <SheetTitle>Sheet title</SheetTitle>
              <SheetDescription>
                A side panel for focused tasks and secondary navigation.
              </SheetDescription>
            </SheetHeader>
            <div className="p-4">
              <p className="text-muted-foreground text-sm">
                Sheet content goes here. Use the footer actions to confirm or
                cancel.
              </p>
            </div>
            <SheetFooter>
              <SheetClose render={<Button variant="outline" />}>
                Cancel
              </SheetClose>
              <SheetClose render={<Button />}>Save</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Cards</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Default card</CardTitle>
              <CardDescription>
                Card descriptions provide supporting context.
              </CardDescription>
              <CardAction>
                <Button variant="ghost" size="icon-sm" aria-label="Card action">
                  <SettingsIcon />
                </Button>
              </CardAction>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Cards group related content and actions in a contained surface.
              </p>
            </CardContent>
            <CardFooter>
              <Button size="sm">Primary action</Button>
              <Button size="sm" variant="ghost">
                Secondary
              </Button>
            </CardFooter>
          </Card>

          <Card size="sm">
            <CardHeader>
              <CardTitle>Small card</CardTitle>
              <CardDescription>
                Compact spacing for dense layouts.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm">
                Use the small size when vertical space is limited.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Skeletons</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <Skeleton className="h-32 w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
          <div className="space-y-3">
            <Skeleton className="size-12 rounded-full" />
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Scroll area</h2>
        <ScrollArea className="h-48 w-full rounded-md border">
          <div className="space-y-4 p-4">
            {Array.from({ length: 8 }, (_, index) => (
              <p key={index} className="text-muted-foreground text-sm">
                Scrollable content row {index + 1}. The custom scrollbar remains
                visible while this area overflows.
              </p>
            ))}
          </div>
        </ScrollArea>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Sidebar</h2>
        <SidebarProvider className="min-h-0 overflow-hidden rounded-lg border">
          <Sidebar collapsible="none" className="h-64 w-64">
            <SidebarHeader className="border-sidebar-border border-b px-4 py-3">
              <p className="font-heading font-semibold">Workspace</p>
            </SidebarHeader>
            <SidebarContent>
              <SidebarGroup>
                <SidebarGroupLabel>Navigation</SidebarGroupLabel>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton type="button" isActive>
                      <HomeIcon />
                      <span>Home</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton type="button">
                      <SettingsIcon />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="border-sidebar-border border-t p-2">
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton type="button">
                    <UserIcon />
                    <span>Account</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarFooter>
          </Sidebar>
        </SidebarProvider>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Avatars</h2>
        <div className="flex flex-wrap items-center gap-6">
          <Avatar size="sm">
            <AvatarFallback>CH</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>CD</AvatarFallback>
            <AvatarBadge>
              <CheckIcon />
            </AvatarBadge>
          </Avatar>
          <Avatar size="lg">
            <AvatarFallback>CL</AvatarFallback>
          </Avatar>
          <AvatarGroup>
            <Avatar>
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>B</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>C</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+2</AvatarGroupCount>
          </AvatarGroup>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Empty state</h2>
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FolderOpenIcon />
            </EmptyMedia>
            <EmptyTitle>No projects yet</EmptyTitle>
            <EmptyDescription>
              Create your first project to start organizing your work.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Create project</Button>
            <Button variant="ghost">Learn more</Button>
          </EmptyContent>
        </Empty>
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
        <h2 className="text-2xl font-semibold">Textareas</h2>
        <div className="grid max-w-md gap-3">
          <Textarea placeholder="Default textarea" />
          <Textarea placeholder="Disabled textarea" disabled />
          <Textarea aria-invalid="true" defaultValue="Invalid value" />
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Input groups</h2>
        <div className="grid max-w-md gap-3">
          <InputGroup>
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput aria-label="Search" placeholder="Search..." />
            <InputGroupAddon align="inline-end">
              <kbd>⌘K</kbd>
            </InputGroupAddon>
          </InputGroup>

          <InputGroup>
            <InputGroupInput
              aria-label="Message"
              placeholder="Write a message..."
            />
            <InputGroupButton size="icon-sm" aria-label="Send message">
              <SendIcon />
            </InputGroupButton>
          </InputGroup>

          <InputGroup>
            <InputGroupAddon align="block-start">Description</InputGroupAddon>
            <InputGroupTextarea
              aria-label="Description"
              placeholder="Add a longer description..."
            />
          </InputGroup>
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
