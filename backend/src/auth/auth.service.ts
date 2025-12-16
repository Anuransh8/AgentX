import { Injectable, BadRequestException, UnauthorizedException, NotFoundException } from "@nestjs/common"
import type { Model } from "mongoose"
import { JwtService } from "@nestjs/jwt"
import * as crypto from "crypto"
import type { UserDocument } from "./auth.schema"
import { InjectModel } from "@nestjs/mongoose"
import { SignUpDto, SignInDto, ForgotPasswordDto, ResetPasswordDto, UpdateProfileDto } from "./auth.dto"
import { EmailService } from "../email/email.service"

@Injectable()
export class AuthService {
  constructor(
    @InjectModel('User') private readonly userModel: Model<UserDocument>,
    private readonly jwtService: JwtService,
    private readonly emailService: EmailService,
  ) {}

  async signUp(signUpDto: SignUpDto): Promise<{ user: any; token: string }> {
    try {
      // Check if user already exists
      const existingUser = await this.userModel.findOne({ email: signUpDto.email })
      if (existingUser) {
        throw new BadRequestException("User with this email already exists")
      }

      // Create new user
      const user = new this.userModel(signUpDto)
      await user.save()

      // Generate JWT token
      const token = this.jwtService.sign({
        userId: user._id,
        email: user.email,
      })

      // Remove password from response
      const userResponse = {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        createdAt: user.createdAt,
      }

      console.log(`✅ New user registered: ${user.email}`)

      // Send welcome email
      try {
        await this.emailService.sendWelcomeEmail(user.toObject())
      } catch (emailError) {
        console.error("❌ Failed to send welcome email:", emailError)
      }

      return { user: userResponse, token }
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error
      }
      console.error("❌ Error during sign up:", error)
      throw new BadRequestException("Failed to create account")
    }
  }

  async signIn(signInDto: SignInDto): Promise<{ user: any; token: string }> {
    try {
      // Find user by email
      const user = await this.userModel.findOne({ email: signInDto.email })
      if (!user) {
        throw new UnauthorizedException("Invalid email or password")
      }

      // Check if user is active
      if (!user.isActive) {
        throw new UnauthorizedException("Account is deactivated")
      }

      // Verify password
      const isPasswordValid = await (user as any).comparePassword(signInDto.password)
      if (!isPasswordValid) {
        throw new UnauthorizedException("Invalid email or password")
      }

      // Update last login
      user.lastLogin = new Date()
      await user.save()

      // Generate JWT token
      const token = this.jwtService.sign({
        userId: user._id,
        email: user.email,
      })

      // Remove password from response
      const userResponse = {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        lastLogin: user.lastLogin,
      }

      console.log(`✅ User signed in: ${user.email}`)

      return { user: userResponse, token }
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error
      }
      console.error("❌ Error during sign in:", error)
      throw new BadRequestException("Failed to sign in")
    }
  }

  async forgotPassword(forgotPasswordDto: ForgotPasswordDto): Promise<{ message: string }> {
    try {
      const user = await this.userModel.findOne({ email: forgotPasswordDto.email })
      if (!user) {
        // Don't reveal if email exists or not
        return { message: "If an account with that email exists, we've sent a password reset link." }
      }

      // Generate reset token
      const resetToken = crypto.randomBytes(32).toString("hex")
      user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex")
      user.resetPasswordExpires = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
      await user.save()

      // Send reset email
      try {
        await this.emailService.sendPasswordResetEmail(user.toObject(), resetToken)
      } catch (emailError) {
        console.error("❌ Failed to send password reset email:", emailError)
        throw new BadRequestException("Failed to send password reset email")
      }

      return { message: "If an account with that email exists, we've sent a password reset link." }
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error
      }
      console.error("❌ Error during forgot password:", error)
      throw new BadRequestException("Failed to process password reset request")
    }
  }

  async resetPassword(resetPasswordDto: ResetPasswordDto): Promise<{ message: string }> {
    try {
      // Hash the token to compare with stored hash
      const hashedToken = crypto.createHash("sha256").update(resetPasswordDto.token).digest("hex")

      const user = await this.userModel.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: new Date() },
      })

      if (!user) {
        throw new BadRequestException("Invalid or expired reset token")
      }

      // Update password
      user.password = resetPasswordDto.password
      user.resetPasswordToken = null
      user.resetPasswordExpires = null
      await user.save()

      console.log(`✅ Password reset successful for: ${user.email}`)

      return { message: "Password has been reset successfully" }
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error
      }
      console.error("❌ Error during password reset:", error)
      throw new BadRequestException("Failed to reset password")
    }
  }

  async getProfile(userId: string): Promise<any> {
    try {
      const user = await this.userModel.findById(userId).select("-password")
      if (!user) {
        throw new NotFoundException("User not found")
      }

      return {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin,
      }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error fetching user profile:", error)
      throw new BadRequestException("Failed to fetch profile")
    }
  }

  async updateProfile(userId: string, updateProfileDto: UpdateProfileDto): Promise<any> {
    try {
      const user = await this.userModel
        .findByIdAndUpdate(userId, updateProfileDto, { new: true, runValidators: true })
        .select("-password")

      if (!user) {
        throw new NotFoundException("User not found")
      }

      return {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin,
      }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error updating user profile:", error)
      throw new BadRequestException("Failed to update profile")
    }
  }

  async validateUser(userId: string): Promise<any> {
    try {
      const user = await this.userModel.findById(userId).select("-password")
      if (!user || !user.isActive) {
        return null
      }
      return user
    } catch (error) {
      return null
    }
  }
}
