import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import type { Document } from "mongoose"

export type SupportTicketDocument = SupportTicket & Document

@Schema({ timestamps: true })
export class SupportTicket {
  @Prop({ required: true, trim: true })
  name: string

  @Prop({ required: true, trim: true, lowercase: true })
  email: string

  @Prop({ required: true, trim: true })
  subject: string

  @Prop({ required: true })
  message: string

  @Prop({
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium",
  })
  priority: string

  @Prop({
    type: String,
    enum: ["open", "in-progress", "resolved", "closed"],
    default: "open",
  })
  status: string

  @Prop({ default: Date.now })
  createdAt: Date

  @Prop({ default: Date.now })
  lastUpdated: Date

  @Prop({ type: String, default: null })
  assignedTo: string

  @Prop({ type: [String], default: [] })
  tags: string[]
}

export const SupportTicketSchema = SchemaFactory.createForClass(SupportTicket)

// Add indexes
SupportTicketSchema.index({ email: 1 })
SupportTicketSchema.index({ status: 1 })
SupportTicketSchema.index({ priority: 1 })
SupportTicketSchema.index({ createdAt: -1 })

// Update lastUpdated on save
SupportTicketSchema.pre("save", function (next) {
  this.lastUpdated = new Date()
  next()
})
