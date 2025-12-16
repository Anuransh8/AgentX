import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import type { Document } from "mongoose"

export type AgentDocument = Agent & Document

@Schema({ timestamps: true })
export class Agent {
  @Prop({ required: true, trim: true })
  name: string

  @Prop({ required: true, trim: true })
  purpose: string

  @Prop({ type: [String], default: [] })
  functions: string[]

  @Prop({ required: true })
  description: string

  @Prop({
    type: String,
    enum: ["active", "inactive", "pending"],
    default: "active",
  })
  status: string

  @Prop({ default: Date.now })
  createdAt: Date

  @Prop({ default: Date.now })
  lastUpdated: Date
}

export const AgentSchema = SchemaFactory.createForClass(Agent)

// Add indexes for better performance
AgentSchema.index({ name: 1 })
AgentSchema.index({ status: 1 })
AgentSchema.index({ createdAt: -1 })

// Update lastUpdated on save
AgentSchema.pre("save", function (next) {
  this.lastUpdated = new Date()
  next()
})
