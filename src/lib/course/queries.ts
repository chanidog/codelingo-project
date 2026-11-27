import { queryOptions } from '@tanstack/react-query'

import {
  courseCatalogSchema,
  courseManifestSchema,
} from '#/lib/course/metadata.ts'
import type {
  CourseCatalog,
  CourseCatalogEntry,
  CourseManifest,
} from '#/lib/course/metadata.ts'
import {
  clearActiveCourseId,
  chooseCourse,
  getActiveCourseId,
  readCourse,
  setActiveCourseId,
} from '#/lib/course/storage.ts'
import type { StoredCourse } from '#/lib/course/storage.ts'

export type ActiveCourseLoadResult =
  | { status: 'ready'; course: StoredCourse }
  | { status: 'empty' }
  | { status: 'error'; message: string }

export async function loadActiveCourseResult(): Promise<ActiveCourseLoadResult> {
  try {
    const id = getActiveCourseId()

    if (!id) return { status: 'empty' }

    const course = await readCourse(id)

    if (!course) {
      clearActiveCourseId()
      return { status: 'empty' }
    }

    return { status: 'ready', course }
  } catch {
    return {
      status: 'error',
      message: 'We couldn’t read your active course from this browser.',
    }
  }
}

export const activeCourseQueryOptions = queryOptions({
  queryKey: ['courses', 'active'],
  queryFn: async () => {
    const id = getActiveCourseId()

    if (!id) return null

    const course = await readCourse(id)

    if (!course) {
      clearActiveCourseId()
      return null
    }

    return course
  },
  retry: false,
  staleTime: Infinity,
})

export const courseCatalogQueryOptions = queryOptions({
  queryKey: ['courses', 'catalog'],
  queryFn: fetchCourseCatalog,
  retry: false,
  staleTime: 0,
})

export function courseMarkdownQueryOptions({
  courseId,
  revision,
  path,
}: {
  courseId: string
  revision: number
  path: string
}) {
  return queryOptions({
    queryKey: ['courses', courseId, revision, 'markdown', path],
    queryFn: async () => {
      const response = await fetch(path)

      if (!response.ok) {
        throw new Error(`Could not load course content (${response.status}).`)
      }

      return response.text()
    },
    retry: false,
    staleTime: Infinity,
  })
}

export async function fetchCourseCatalog(): Promise<CourseCatalog> {
  const response = await fetch('/courses/index.json')

  if (!response.ok) {
    throw new Error(`Could not load the course catalog (${response.status}).`)
  }

  return courseCatalogSchema.parse(await response.json())
}

export async function fetchCourseManifest(
  entry: CourseCatalogEntry,
): Promise<CourseManifest> {
  const response = await fetch(entry.manifestPath)

  if (!response.ok) {
    throw new Error(`Could not load "${entry.title}" (${response.status}).`)
  }

  const manifest = courseManifestSchema.parse(await response.json())

  if (
    manifest.id !== entry.id ||
    manifest.title !== entry.title ||
    manifest.logo !== entry.logo
  ) {
    throw new Error(
      `The catalog entry for "${entry.title}" does not match its course file.`,
    )
  }

  return manifest
}

export async function installAndActivateCourse(entry: CourseCatalogEntry) {
  const manifest = await fetchCourseManifest(entry)
  const storedCourse = await chooseCourse(manifest)

  setActiveCourseId(storedCourse.id)

  return storedCourse
}
