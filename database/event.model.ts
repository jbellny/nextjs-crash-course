import { Document, Model, Schema, model, models } from "mongoose"

interface EventDocument extends Document {
  title: string
  slug: string
  description: string
  overview: string
  image: string
  venue: string
  location: string
  date: string
  time: string
  mode: string
  audience: string
  agenda: string[]
  organizer: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

type RequiredEventStringField =
  | "title"
  | "description"
  | "overview"
  | "image"
  | "venue"
  | "location"
  | "date"
  | "time"
  | "mode"
  | "audience"
  | "organizer"

const slugify = (value: string): string =>
  (() => {
    const cleanedSlug = value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")

    if (cleanedSlug.length > 0) {
      return cleanedSlug
    }

    return `untitled-${Date.now().toString(36)}-${Math.random()
      .toString(36)
      .slice(2, 8)}`
  })()

const normalizeTime = (value: string): string => {
  const trimmed = value.trim()
  const twentyFourHourMatch = trimmed.match(/^([01]?\d|2[0-3]):([0-5]\d)$/)
  if (twentyFourHourMatch) {
    const [, hours, minutes] = twentyFourHourMatch
    return `${hours.padStart(2, "0")}:${minutes}`
  }

  const twelveHourMatch = trimmed.match(
    /^([1-9]|1[0-2]):([0-5]\d)\s*(am|pm)$/i
  )
  if (twelveHourMatch) {
    const [, rawHours, minutes, meridiem] = twelveHourMatch
    let hours = Number(rawHours)
    const normalizedMeridiem = meridiem.toLowerCase()
    if (normalizedMeridiem === "pm" && hours !== 12) {
      hours += 12
    } else if (normalizedMeridiem === "am" && hours === 12) {
      hours = 0
    }
    return `${String(hours).padStart(2, "0")}:${minutes}`
  }

  throw new Error("Time must be in HH:mm or h:mm AM/PM format")
}

const nonEmptyStringValidator = (value: string): boolean =>
  typeof value === "string" && value.trim().length > 0

const nonEmptyStringArrayValidator = (value: string[]): boolean =>
  Array.isArray(value) &&
  value.length > 0 &&
  value.every((entry) => typeof entry === "string" && entry.trim().length > 0)

const eventSchema = new Schema<EventDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Title is required"],
    },
    slug: {
      type: String,
      unique: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Description is required"],
    },
    overview: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Overview is required"],
    },
    image: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Image is required"],
    },
    venue: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Venue is required"],
    },
    location: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Location is required"],
    },
    date: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Date is required"],
    },
    time: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Time is required"],
    },
    mode: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Mode is required"],
    },
    audience: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Audience is required"],
    },
    agenda: {
      type: [String],
      required: true,
      validate: [nonEmptyStringArrayValidator, "Agenda must contain entries"],
    },
    organizer: {
      type: String,
      required: true,
      trim: true,
      validate: [nonEmptyStringValidator, "Organizer is required"],
    },
    tags: {
      type: [String],
      required: true,
      validate: [nonEmptyStringArrayValidator, "Tags must contain entries"],
    },
  },
  {
    timestamps: true,
    strict: true,
  }
)

eventSchema.index({ slug: 1 }, { unique: true })

eventSchema.pre("save", function validateAndNormalizeEvent() {
  const requiredStringFields: RequiredEventStringField[] = [
    "title",
    "description",
    "overview",
    "image",
    "venue",
    "location",
    "date",
    "time",
    "mode",
    "audience",
    "organizer",
  ]

  // Enforce that all required string fields are present and not just whitespace.
  for (const field of requiredStringFields) {
    const fieldValue = this[field]
    if (typeof fieldValue !== "string" || fieldValue.trim().length === 0) {
      throw new Error(`${field} is required`)
    }
    this[field] = fieldValue.trim()
  }

  if (!Array.isArray(this.agenda) || this.agenda.length === 0) {
    throw new Error("agenda must contain at least one item")
  }

  if (!Array.isArray(this.tags) || this.tags.length === 0) {
    throw new Error("tags must contain at least one item")
  }

  this.agenda = this.agenda.map((entry) => entry.trim())
  this.tags = this.tags.map((entry) => entry.trim())

  if (this.agenda.some((entry) => entry.length === 0)) {
    throw new Error("agenda cannot include empty items")
  }

  if (this.tags.some((entry) => entry.length === 0)) {
    throw new Error("tags cannot include empty items")
  }

  // Regenerate slug only when title changes (or slug is missing).
  if (this.isModified("title") || !this.slug) {
    this.slug = slugify(this.title)
  }

  // Normalize date/time so persisted values have a consistent shape.
  const parsedDate = new Date(this.date)
  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error("date must be a valid date value")
  }

  this.date = parsedDate.toISOString()

  try {
    this.time = normalizeTime(this.time)
  } catch (error) {
    throw error
  }
})

const Event: Model<EventDocument> =
  (models.Event as Model<EventDocument> | undefined) ??
  model<EventDocument>("Event", eventSchema)

export { Event }
export type { EventDocument }
