import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import type { Document } from "mongoose"

export type EngineerRequestDocument = EngineerRequest & Document

@Schema({ timestamps: true })
export class EngineerRequest {
  @Prop({ required: true })
  description: string

  @Prop({
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium",
  })
  priority: string

  @Prop({ type: [String], default: [] })
  attachments: string[]

  @Prop({
    type: String,
    enum: ["pending", "assigned", "in-progress", "completed", "cancelled"],
    default: "pending",
  })
  status: string

  @Prop({ type: String, default: null })
  assignedEngineer: string

  @Prop({ type: String, default: null })
  estimatedHours: string

  @Prop({ type: String, default: null })
  completionNotes: string

  @Prop({ default: Date.now })
  createdAt: Date

  @Prop({ default: Date.now })
  lastUpdated: Date

  @Prop({ type: String, required: true })
  trackingId: string
}

export const EngineerRequestSchema = SchemaFactory.createForClass(EngineerRequest)

// Add indexes
EngineerRequestSchema.index({ trackingId: 1 })
EngineerRequestSchema.index({ status: 1 })
EngineerRequestSchema.index({ priority: 1 })
EngineerRequestSchema.index({ createdAt: -1 })

// Generate tracking ID before save
EngineerRequestSchema.pre("save", function (next) {
  if (!this.trackingId) {
    this.trackingId = `ENG-${Date.now()}`
  }
  this.lastUpdated = new Date()
  next()
})
