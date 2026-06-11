import { Document, Model, Schema, Types, model, models } from "mongoose"

import { Event } from "./event.model"

interface BookingDocument extends Document {
  eventId: Types.ObjectId
  email: string
  createdAt: Date
  updatedAt: Date
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const bookingSchema = new Schema<BookingDocument>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: (value: string) => emailRegex.test(value),
        message: "Please provide a valid email address",
      },
    },
  },
  {
    timestamps: true,
    strict: true,
  }
)

bookingSchema.index({ eventId: 1 })

bookingSchema.pre("save", async function validateBooking() {
  if (!this.email || !emailRegex.test(this.email.trim().toLowerCase())) {
    throw new Error("Please provide a valid email address")
  }
  this.email = this.email.trim().toLowerCase()

  // Validate event references at write time to avoid orphaned bookings.
  if (this.isModified("eventId") || this.isNew) {
    const eventExists = await Event.exists({ _id: this.eventId })
    if (!eventExists) {
      throw new Error("Referenced event does not exist")
    }
  }
})

const Booking: Model<BookingDocument> =
  (models.Booking as Model<BookingDocument> | undefined) ??
  model<BookingDocument>("Booking", bookingSchema)

export { Booking }
export type { BookingDocument }
