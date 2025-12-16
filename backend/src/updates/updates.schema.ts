import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import type { Document } from "mongoose"

export type AgentUpdateDocument = AgentUpdate & Document

@Schema({ timestamps: true })
export class AgentUpdate {
  @Prop({ required: true, trim: true })
  agentName: string

  @Prop({ required: true })
  currentStatus: string

  @Prop({ required: true })
  changes: string

  @Prop({
    type: String,
    enum: ["low", "medium", "high"],
    default: "medium",
  })
  urgency: string

  @Prop({
    type: String,
    enum: ["pending", "reviewing", "approved", "in-progress", "completed", "rejected"],
    default: "pending",
  })
  status: string

  @Prop({ type: String, default: null })
  assignedTo: string

  @Prop({ type: String, default: null })
  reviewNotes: string

  @Prop({ type: String, default: null })
  completionNotes: string

  @Prop({ default: Date.now })
  createdAt: Date

  @Prop({ default: Date.now })
  lastUpdated: Date

  @Prop({ type: String, required: true })
  requestId: string
}

export const AgentUpdateSchema = SchemaFactory.createForClass(AgentUpdate)

// Add indexes
AgentUpdateSchema.index({ agentName: 1 })
AgentUpdateSchema.index({ requestId: 1 })
AgentUpdateSchema.index({ status: 1 })
AgentUpdateSchema.index({ urgency: 1 })
AgentUpdateSchema.index({ createdAt: -1 })

// Generate request ID before save
AgentUpdateSchema.pre("save", function (next) {
  if (!this.requestId) {
    this.requestId = `UPD-${Date.now()}`
  }
  this.lastUpdated = new Date()
  next()
})
