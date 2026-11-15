import { Link } from '@tanstack/react-router'

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '#/components/ui/sidebar'

const items = [
  {
    title: 'Learn',
    to: '/home' as const,
    image: '/home.svg',
  },
  {
    title: 'Shop',
    to: '/shop' as const,
    image: '/store.svg',
  },
  {
    title: 'Leaderboards',
    to: '/leaderboards' as const,
    image: '/leaderboards.svg',
  },
] as const

export function NavItems() {
  return (
    <SidebarGroup>
      <SidebarMenu>
        {items.map((item) => (
          <SidebarMenuItem key={item.title}>
            <SidebarMenuButton
              size="lg"
              tooltip={item.title}
              className="leading font-bold uppercase"
              render={
                'to' in item ? (
                  <Link to={item.to} activeProps={{ 'data-active': '' }} />
                ) : undefined
              }
            >
              <img
                src={item.image}
                alt=""
                width={32}
                height={32}
                className="size-8 shrink-0"
              />
              <span className="group-data-[collapsible=icon]:hidden">
                {item.title}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
