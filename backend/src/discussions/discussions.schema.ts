import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import type { Document } from "mongoose"

export type DiscussionDocument = Discussion & Document

@Schema({ timestamps: true })
export class Discussion {
  @Prop({ required: true, trim: true })
  title: string

  @Prop({ required: true })
  message: string

  @Prop({
    type: String,
    enum: ["open", "resolved", "closed"],
    default: "open",
  })
  status: string

  @Prop({ type: String, default: null })
  userEmail: string

  @Prop({ type: String, default: null })
  userName: string

  @Prop({ type: Number, default: 1 })
  messageCount: number

  @Prop({ default: Date.now })
  createdAt: Date

  @Prop({ default: Date.now })
  lastUpdated: Date

  @Prop({ type: [String], default: [] })
  tags: string[]

  @Prop({ type: String, default: null })
  assignedTo: string
}

export const DiscussionSchema = SchemaFactory.createForClass(Discussion)

// Add indexes
DiscussionSchema.index({ status: 1 })
DiscussionSchema.index({ userEmail: 1 })
DiscussionSchema.index({ createdAt: -1 })
DiscussionSchema.index({ title: "text", message: "text" })

// Update lastUpdated on save
DiscussionSchema.pre("save", function (next) {
  this.lastUpdated = new Date()
  next()
})
