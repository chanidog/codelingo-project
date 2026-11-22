import { z } from 'zod'

import { courseManifestSchema } from '#/lib/course/metadata.ts'
import type { CourseManifest } from '#/lib/course/metadata.ts'

export const ACTIVE_COURSE_STORAGE_KEY = 'codelingo.activeCourseId'

export const storedCourseSchema = z.strictObject({
  ...courseManifestSchema.shape,
  chosenAt: z.number().int().nonnegative(),
})

export type StoredCourse = z.infer<typeof storedCourseSchema>

const DB_NAME = 'codelingo'
const DB_VERSION = 2
const STORE_NAME = 'courses'

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available in this environment.'))
      return
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () =>
      reject(request.error ?? new Error('Failed to open IndexedDB.'))
  })
}

export async function readCourse(
  id: string,
): Promise<StoredCourse | undefined> {
  const db = await openDb()

  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readonly')
      const request = transaction.objectStore(STORE_NAME).get(id)

      request.onsuccess = () => {
        try {
          resolve(
            request.result === undefined
              ? undefined
              : storedCourseSchema.parse(request.result),
          )
        } catch (error) {
          reject(error)
        }
      }
      request.onerror = () =>
        reject(request.error ?? new Error('Failed to read course.'))
    })
  } finally {
    db.close()
  }
}

export async function chooseCourse(
  input: CourseManifest,
): Promise<StoredCourse> {
  const course = courseManifestSchema.parse(input)
  const record: StoredCourse = { ...course, chosenAt: Date.now() }
  const db = await openDb()

  try {
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, 'readwrite')

      transaction.objectStore(STORE_NAME).put(record)
      transaction.oncomplete = () => resolve()
      transaction.onerror = () =>
        reject(transaction.error ?? new Error('Failed to save course.'))
      transaction.onabort = () =>
        reject(transaction.error ?? new Error('Course save was cancelled.'))
    })

    return record
  } finally {
    db.close()
  }
}

export function getActiveCourseId(): string | null {
  if (typeof window === 'undefined') {
    throw new Error('Active course selection is only available in a browser.')
  }

  return window.localStorage.getItem(ACTIVE_COURSE_STORAGE_KEY)
}

export function setActiveCourseId(id: string): void {
  if (typeof window === 'undefined') {
    throw new Error('Active course selection is only available in a browser.')
  }

  window.localStorage.setItem(ACTIVE_COURSE_STORAGE_KEY, id)
}

export function clearActiveCourseId(): void {
  if (typeof window === 'undefined') {
    throw new Error('Active course selection is only available in a browser.')
  }

  window.localStorage.removeItem(ACTIVE_COURSE_STORAGE_KEY)
}
