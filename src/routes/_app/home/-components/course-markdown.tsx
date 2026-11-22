import { useQuery } from '@tanstack/react-query'
import { Markdown } from '@tanstack/markdown/react'

import { Skeleton } from '#/components/ui/skeleton.tsx'
import { courseMarkdownQueryOptions } from '#/lib/course/queries.ts'

export function CourseMarkdown({
  courseId,
  revision,
  path,
  label,
}: {
  courseId: string
  revision: number
  path: string
  label: string
}) {
  const markdown = useQuery(
    courseMarkdownQueryOptions({ courseId, revision, path }),
  )

  if (markdown.isPending) {
    return (
      <div
        aria-label={`Loading ${label}`}
        aria-busy="true"
        className="flex min-h-48 items-center justify-center"
      >
        <Skeleton className="h-5 w-48" />
      </div>
    )
  }

  if (markdown.isError) {
    return (
      <p role="alert" className="text-destructive">
        We couldn’t load {label}.
      </p>
    )
  }

  return <MarkdownArticle source={markdown.data} />
}

function MarkdownArticle({ source }: { source: string }) {
  return (
    <article className="prose prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground prose-a:text-primary dark:prose-invert max-w-none">
      <Markdown>{source}</Markdown>
    </article>
  )
}
