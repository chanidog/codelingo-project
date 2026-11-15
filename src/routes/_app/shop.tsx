import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/shop')({
  component: ShopPage,
})

function ShopPage() {
  return <h1 className="text-2xl font-bold">Shop</h1>
}
