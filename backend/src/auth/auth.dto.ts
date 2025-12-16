import { IsString, IsEmail, IsNotEmpty, MinLength, MaxLength, IsOptional } from "class-validator"
import { Transform } from "class-transformer"

export class SignUpDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2, { message: "First name must be at least 2 characters long" })
  @MaxLength(50, { message: "First name must not exceed 50 characters" })
  @Transform(({ value }) => value?.trim())
  firstName: string

  @IsString()
  @IsNotEmpty()
  @MinLength(2, { message: "Last name must be at least 2 characters long" })
  @MaxLength(50, { message: "Last name must not exceed 50 characters" })
  @Transform(({ value }) => value?.trim())
  lastName: string

  @IsEmail({}, { message: "Please provide a valid email address" })
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim().toLowerCase())
  email: string

  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: "Password must be at least 8 characters long" })
  @MaxLength(100, { message: "Password must not exceed 100 characters" })
  password: string
}

export class SignInDto {
  @IsEmail({}, { message: "Please provide a valid email address" })
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim().toLowerCase())
  email: string

  @IsString()
  @IsNotEmpty()
  password: string
}

export class ForgotPasswordDto {
  @IsEmail({}, { message: "Please provide a valid email address" })
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim().toLowerCase())
  email: string
}

export class ResetPasswordDto {
  @IsString()
  @IsNotEmpty()
  token: string

  @IsString()
  @IsNotEmpty()
  @MinLength(8, { message: "Password must be at least 8 characters long" })
  @MaxLength(100, { message: "Password must not exceed 100 characters" })
  password: string
}

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @Transform(({ value }) => value?.trim())
  firstName?: string

  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  @Transform(({ value }) => value?.trim())
  lastName?: string
}
