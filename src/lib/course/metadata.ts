import { z } from 'zod'

export const SUPPORTED_FORMAT_VERSION = 1

const courseIdSchema = z
  .string()
  .min(3)
  .max(64)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)

const entityIdSchema = z
  .string()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)

const courseLogoSchema = z
  .string()
  .regex(/^\/courses\/[a-z0-9]+(?:-[a-z0-9]+)*\/logo\.svg$/)

const manifestPathSchema = z
  .string()
  .regex(/^\/courses\/[a-z0-9]+(?:-[a-z0-9]+)*\/course\.json$/)

const courseInfoPathSchema = z
  .string()
  .regex(/^\/courses\/[a-z0-9]+(?:-[a-z0-9]+)*\/course-info\.md$/)

const unitNotesPathSchema = z
  .string()
  .regex(
    /^\/courses\/[a-z0-9]+(?:-[a-z0-9]+)*\/units\/[a-z0-9]+(?:-[a-z0-9]+)*\/notes\.md$/,
  )

function requireUniqueIds(
  items: Array<{ id: string }>,
  context: z.RefinementCtx,
) {
  const seen = new Set<string>()

  for (const [index, item] of items.entries()) {
    if (seen.has(item.id)) {
      context.addIssue({
        code: 'custom',
        path: [index, 'id'],
        message: `Duplicate ID "${item.id}" in this list.`,
      })
    }

    seen.add(item.id)
  }
}

function requireUniqueLessonIds(
  units: Array<{ lessons: Array<{ id: string }> }>,
  context: z.RefinementCtx,
) {
  const seen = new Map<string, number>()

  for (const [unitIndex, unit] of units.entries()) {
    for (const [lessonIndex, lesson] of unit.lessons.entries()) {
      const firstUnitIndex = seen.get(lesson.id)

      if (firstUnitIndex !== undefined) {
        context.addIssue({
          code: 'custom',
          path: [unitIndex, 'lessons', lessonIndex, 'id'],
          message: `Duplicate lesson ID "${lesson.id}" is also used in unit ${firstUnitIndex + 1}.`,
        })
      } else {
        seen.set(lesson.id, unitIndex)
      }
    }
  }
}

const questionsSchema = z
  .array(
    z.strictObject({
      id: entityIdSchema,
    }),
  )
  .length(5)
  .superRefine(requireUniqueIds)

const quizzesSchema = z
  .array(
    z.strictObject({
      id: entityIdSchema,
      questions: questionsSchema,
    }),
  )
  .length(3)
  .superRefine(requireUniqueIds)

const lessonsSchema = z
  .array(
    z.strictObject({
      id: entityIdSchema,
      title: z.string().min(1).max(120),
      quizzes: quizzesSchema,
    }),
  )
  .min(1)
  .superRefine(requireUniqueIds)

const unitsSchema = z
  .array(
    z.strictObject({
      id: entityIdSchema,
      title: z.string().min(1).max(120),
      notesPath: unitNotesPathSchema.optional(),
      lessons: lessonsSchema,
    }),
  )
  .min(1)
  .superRefine(requireUniqueIds)
  .superRefine(requireUniqueLessonIds)

export const courseManifestSchema = z.strictObject({
  formatVersion: z.literal(SUPPORTED_FORMAT_VERSION),
  id: courseIdSchema,
  revision: z.number().int().positive(),
  title: z.string().min(1).max(120),
  logo: courseLogoSchema.optional(),
  courseInfoPath: courseInfoPathSchema.optional(),
  units: unitsSchema,
})

export const courseCatalogEntrySchema = z.strictObject({
  id: courseIdSchema,
  title: z.string().min(1).max(120),
  logo: courseLogoSchema.optional(),
  manifestPath: manifestPathSchema,
})

export const courseCatalogSchema = z.strictObject({
  formatVersion: z.literal(SUPPORTED_FORMAT_VERSION),
  officialCourses: z.array(courseCatalogEntrySchema),
})

export type CourseManifest = z.infer<typeof courseManifestSchema>
export type CourseUnit = CourseManifest['units'][number]
export type CourseLesson = CourseUnit['lessons'][number]
export type CourseQuiz = CourseLesson['quizzes'][number]
export type CourseQuestion = CourseQuiz['questions'][number]
export type CourseCatalogEntry = z.infer<typeof courseCatalogEntrySchema>
export type CourseCatalog = z.infer<typeof courseCatalogSchema>
