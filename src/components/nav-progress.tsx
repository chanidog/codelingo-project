import { useEffect } from 'react'
import { useRouterState } from '@tanstack/react-router'
import { BProgress } from '@bprogress/core'

BProgress.configure({ showSpinner: false, trickleSpeed: 120 })

export function NavProgress() {
  const isLoading = useRouterState({ select: (state) => state.isLoading })

  useEffect(() => {
    if (!isLoading) {
      if (BProgress.isStarted()) {
        BProgress.done()
      }

      return
    }

    // Delay the bar so instant navigations never flash it.
    const timer = setTimeout(() => BProgress.start(), 150)

    return () => clearTimeout(timer)
  }, [isLoading])

  return null
}
