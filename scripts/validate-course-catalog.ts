import { access, readFile } from 'node:fs/promises'
import { dirname, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

import {
  courseCatalogSchema,
  courseManifestSchema,
} from '../src/lib/course/metadata.ts'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const publicRoot = resolve(projectRoot, 'public')

async function readJson(path: string): Promise<unknown> {
  try {
    return JSON.parse(await readFile(path, 'utf8'))
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'Invalid JSON.'
    throw new Error(`Could not read ${path}: ${detail}`)
  }
}

function resolvePublicPath(path: string): string {
  const resolved = resolve(publicRoot, `.${path}`)

  if (!resolved.startsWith(`${publicRoot}${sep}`)) {
    throw new Error(`Course asset path escapes public/: ${path}`)
  }

  return resolved
}

export async function validateCourseCatalog() {
  const indexPath = resolve(publicRoot, 'courses/index.json')
  const catalog = courseCatalogSchema.parse(await readJson(indexPath))
  const ids = new Set<string>()

  for (const entry of catalog.officialCourses) {
    if (ids.has(entry.id)) {
      throw new Error(`Duplicate official course ID: ${entry.id}`)
    }
    ids.add(entry.id)

    const expectedFolder = `/courses/${entry.id}`
    const expectedManifestPath = `${expectedFolder}/course.json`
    const expectedLogoPath = `${expectedFolder}/logo.svg`

    if (entry.manifestPath !== expectedManifestPath) {
      throw new Error(
        `${entry.id} must use manifest path ${expectedManifestPath}.`,
      )
    }

    if (entry.logo && entry.logo !== expectedLogoPath) {
      throw new Error(`${entry.id} must use logo path ${expectedLogoPath}.`)
    }

    const manifestPath = resolvePublicPath(entry.manifestPath)
    const manifest = courseManifestSchema.parse(await readJson(manifestPath))

    if (
      manifest.id !== entry.id ||
      manifest.title !== entry.title ||
      manifest.logo !== entry.logo
    ) {
      throw new Error(
        `Catalog metadata does not match the manifest for ${entry.id}.`,
      )
    }

    if (manifest.logo) {
      const logoPath = resolvePublicPath(manifest.logo)

      try {
        await access(logoPath)
      } catch {
        throw new Error(`Missing course logo for ${entry.id}: ${logoPath}`)
      }
    }

    if (manifest.courseInfoPath) {
      const expectedCourseInfoPath = `${expectedFolder}/course-info.md`

      if (manifest.courseInfoPath !== expectedCourseInfoPath) {
        throw new Error(
          `${entry.id} must use course information path ${expectedCourseInfoPath}.`,
        )
      }

      await requireAsset(manifest.courseInfoPath, entry.id)
    }

    for (const unit of manifest.units) {
      if (!unit.notesPath) continue

      const expectedNotesPath = `${expectedFolder}/units/${unit.id}/notes.md`

      if (unit.notesPath !== expectedNotesPath) {
        throw new Error(
          `${entry.id}/${unit.id} must use notes path ${expectedNotesPath}.`,
        )
      }

      await requireAsset(unit.notesPath, `${entry.id}/${unit.id}`)
    }
  }

  console.info(
    `Validated ${catalog.officialCourses.length} official course(s).`,
  )
}

async function requireAsset(path: string, label: string) {
  const assetPath = resolvePublicPath(path)

  try {
    await access(assetPath)
  } catch {
    throw new Error(`Missing Markdown asset for ${label}: ${assetPath}`)
  }
}
