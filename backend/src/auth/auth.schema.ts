import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
import type { Document } from "mongoose"
import * as bcrypt from "bcrypt"

export type UserDocument = User & Document

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  firstName: string

  @Prop({ required: true, trim: true })
  lastName: string

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string

  @Prop({ required: true })
  password: string

  @Prop({ default: true })
  isActive: boolean

  @Prop({ default: Date.now })
  createdAt: Date

  @Prop({ default: Date.now })
  lastLogin: Date

  @Prop({ type: String, default: null })
  resetPasswordToken: string

  @Prop({ type: Date, default: null })
  resetPasswordExpires: Date
}

export const UserSchema = SchemaFactory.createForClass(User)

// Hash password before saving
UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next()

  try {
    const salt = await bcrypt.genSalt(12)
    this.password = await bcrypt.hash(this.password, salt)
    next()
  } catch (error) {
    next(error)
  }
})

// Compare password method
UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password)
}

// Add indexes
UserSchema.index({ email: 1 })
UserSchema.index({ createdAt: -1 })
