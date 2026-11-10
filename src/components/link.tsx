import * as React from 'react'
import { createLink } from '@tanstack/react-router'
import type { LinkComponent } from '@tanstack/react-router'
import { cn } from 'cn'

export type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement>

const BaseLink = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, ...props }, ref) => {
    return (
      <a
        ref={ref}
        className={cn(
          'text-primary underline-offset-4 hover:underline',
          className,
        )}
        {...props}
      />
    )
  },
)

BaseLink.displayName = 'BaseLink'

const CreatedLink = createLink(BaseLink)

export const Link: LinkComponent<typeof BaseLink> = (props) => {
  return <CreatedLink preload="intent" {...props} />
}
