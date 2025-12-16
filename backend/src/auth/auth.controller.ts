import { Controller, Post, Get, Patch, UseGuards, HttpStatus, HttpCode, Body, Req } from "@nestjs/common"
import { AuthService } from "./auth.service"
import { JwtAuthGuard } from "./jwt-auth.guard"
import { SignUpDto, SignInDto, ForgotPasswordDto, ResetPasswordDto, UpdateProfileDto } from "./auth.dto"

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("signup")
  @HttpCode(HttpStatus.CREATED)
  async signUp(@Body() signUpDto: SignUpDto) {
    console.log("📝 User signing up:", signUpDto.email)
    const result = await this.authService.signUp(signUpDto)

    return {
      success: true,
      message: "Account created successfully",
      data: result,
    }
  }

  @Post("signin")
  @HttpCode(HttpStatus.OK)
  async signIn(@Body() signInDto: SignInDto) {
    console.log("🔐 User signing in:", signInDto.email)
    const result = await this.authService.signIn(signInDto)

    return {
      success: true,
      message: "Signed in successfully",
      data: result,
    }
  }

  @Post("forgot-password")
  @HttpCode(HttpStatus.OK)
  async forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
    console.log("🔑 Password reset requested for:", forgotPasswordDto.email)
    const result = await this.authService.forgotPassword(forgotPasswordDto)

    return {
      success: true,
      message: result.message,
    }
  }

  @Post("reset-password")
  @HttpCode(HttpStatus.OK)
  async resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    console.log("🔄 Password reset attempt")
    const result = await this.authService.resetPassword(resetPasswordDto)

    return {
      success: true,
      message: result.message,
    }
  }

  @Get("profile")
  @UseGuards(JwtAuthGuard)
  async getProfile(@Req() req) {
    console.log("👤 Fetching profile for user:", req.user.userId)
    const profile = await this.authService.getProfile(req.user.userId)

    return {
      success: true,
      message: "Profile retrieved successfully",
      data: profile,
    }
  }

  @Patch("profile")
  @UseGuards(JwtAuthGuard)
  async updateProfile(@Req() req, @Body() updateProfileDto: UpdateProfileDto) {
    console.log("✏️ Updating profile for user:", req.user.userId)
    const profile = await this.authService.updateProfile(req.user.userId, updateProfileDto)

    return {
      success: true,
      message: "Profile updated successfully",
      data: profile,
    }
  }

  @Post("verify")
  @UseGuards(JwtAuthGuard)
  async verifyToken(@Req() req) {
    return {
      success: true,
      message: "Token is valid",
      data: { userId: req.user.userId, email: req.user.email },
    }
  }
}
