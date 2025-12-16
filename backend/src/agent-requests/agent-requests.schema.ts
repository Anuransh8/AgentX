import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import type { Document } from "mongoose"

export type AgentRequestDocument = AgentRequest & Document

@Schema({ timestamps: true })
export class AgentRequest {
  @Prop({ required: true, trim: true })
  name: string

  @Prop({ required: true, trim: true })
  purpose: string

  @Prop({ required: true })
  requirements: string

  @Prop({
    type: String,
    enum: ["basic", "intermediate", "advanced"],
    default: "basic",
  })
  complexity: string

  @Prop({
    type: String,
    enum: ["pending", "reviewing", "approved", "in-development", "completed", "rejected"],
    default: "pending",
  })
  status: string

  @Prop({ type: String, default: null })
  assignedTo: string

  @Prop({ type: String, default: null })
  estimatedTime: string

  @Prop({ type: String, default: null })
  completionNotes: string

  @Prop({ default: Date.now })
  createdAt: Date

  @Prop({ default: Date.now })
  lastUpdated: Date

  @Prop({ type: String, required: true })
  requestId: string

  @Prop({ type: String, default: null })
  userEmail: string

  @Prop({ type: String, default: null })
  userName: string
}

export const AgentRequestSchema = SchemaFactory.createForClass(AgentRequest)

// Add indexes
AgentRequestSchema.index({ requestId: 1 })
AgentRequestSchema.index({ status: 1 })
AgentRequestSchema.index({ complexity: 1 })
AgentRequestSchema.index({ createdAt: -1 })
AgentRequestSchema.index({ userEmail: 1 })

// Generate request ID before save
AgentRequestSchema.pre("save", function (next) {
  if (!this.requestId) {
    this.requestId = `REQ-${Date.now()}`
  }
  this.lastUpdated = new Date()
  next()
})
