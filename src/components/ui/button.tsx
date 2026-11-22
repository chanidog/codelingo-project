import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 uppercase tracking-wide font-bold",
  {
    variants: {
      variant: {
        default:
          'border-border border-2 border-b-4 bg-background shadow-xs hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground focus-visible:ring-ring/20 dark:border-input dark:bg-input/30 dark:hover:bg-input/50 active:border-b-2',
        outline:
          'border-border border-2 bg-transparent shadow-xs hover:bg-muted hover:text-foreground focus-visible:ring-ring/20 aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:hover:bg-input/50',
        primary:
          'bg-primary text-primary-foreground hover:bg-[color-mix(in_srgb,var(--primary),white_20%)] border-[oklch(from_var(--primary)_calc(l_-_0.16)_c_h)] border-0 border-b-4 active:border-b-0 aria-expanded:bg-primary aria-expanded:text-primary-foreground focus-visible:border-primary/40 focus-visible:border-b-[oklch(from_var(--primary)_calc(l_-_0.16)_c_h)] focus-visible:ring-primary/20 dark:focus-visible:ring-primary/40',
        'primary-outline':
          'bg-transparent text-primary border-0 hover:bg-border/50 aria-expanded:bg-background aria-expanded:text-primary focus-visible:border-primary/40 focus-visible:ring-primary/20 dark:focus-visible:ring-primary/40',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-[color-mix(in_srgb,var(--secondary),white_20%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground border-[oklch(from_var(--secondary)_calc(l_-_0.16)_c_h)] border-0 border-b-4 active:border-b-0 focus-visible:border-secondary/40 focus-visible:border-b-[oklch(from_var(--secondary)_calc(l_-_0.16)_c_h)] focus-visible:ring-secondary/20 dark:focus-visible:ring-secondary/40',
        'secondary-outline':
          'bg-transparent text-secondary border-0 hover:bg-border/50 aria-expanded:bg-background aria-expanded:text-secondary focus-visible:border-secondary/40 focus-visible:ring-secondary/20 dark:focus-visible:ring-secondary/40',
        locked:
          'bg-lesson-locked text-lesson-locked-foreground aria-expanded:bg-lesson-locked aria-expanded:text-lesson-locked-foreground border-[oklch(from_var(--lesson-locked)_calc(l_-_0.16)_c_h)] border-0 border-b-4 focus-visible:border-lesson-locked/40 focus-visible:border-b-[oklch(from_var(--lesson-locked)_calc(l_-_0.16)_c_h)] focus-visible:ring-lesson-locked/20 dark:focus-visible:ring-lesson-locked/40',
        ghost:
          'bg-transparent border-0 hover:bg-border/50 hover:text-foreground aria-expanded:bg-background aria-expanded:text-foreground',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-[color-mix(in_srgb,var(--destructive),white_16%)] border-[oklch(from_var(--destructive)_calc(l_-_0.20)_c_h)] border-0 border-b-4 active:border-b-0 focus-visible:border-destructive/40 focus-visible:border-b-[oklch(from_var(--destructive)_calc(l_-_0.20)_c_h)] focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40',
        'destructive-outline':
          'bg-transparent text-destructive border-0 hover:bg-destructive/10 aria-expanded:bg-destructive/10 aria-expanded:text-destructive focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default:
          'h-9 gap-1.5 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),8px)] px-2 text-xs in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: 'h-8 gap-1 px-2.5 in-data-[slot=button-group]:rounded-md has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5',
        lg: 'h-10 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2',
        icon: 'size-9',
        'icon-xs':
          "size-6 rounded-[min(var(--radius-md),8px)] in-data-[slot=button-group]:rounded-md [&_svg:not([class*='size-'])]:size-3",
        'icon-sm':
          'size-8 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-md',
        'icon-lg': 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
