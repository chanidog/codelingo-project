import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_app/leaderboards')({
  component: LeaderboardsPage,
})

function LeaderboardsPage() {
  return <h1 className="text-2xl font-bold">Leaderboards</h1>
}
