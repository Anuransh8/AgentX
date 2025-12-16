import { IsString, IsOptional, IsNotEmpty, MinLength, MaxLength, IsEnum, IsEmail } from "class-validator"
import { Transform } from "class-transformer"

export class CreateAgentRequestDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2, { message: "Agent name must be at least 2 characters long" })
  @MaxLength(100, { message: "Agent name must not exceed 100 characters" })
  @Transform(({ value }) => value?.trim())
  name: string

  @IsString()
  @IsNotEmpty()
  @MinLength(10, { message: "Purpose must be at least 10 characters long" })
  @MaxLength(500, { message: "Purpose must not exceed 500 characters" })
  @Transform(({ value }) => value?.trim())
  purpose: string

  @IsString()
  @IsNotEmpty()
  @MinLength(20, { message: "Requirements must be at least 20 characters long" })
  @MaxLength(2000, { message: "Requirements must not exceed 2000 characters" })
  @Transform(({ value }) => value?.trim())
  requirements: string

  @IsOptional()
  @IsEnum(["basic", "intermediate", "advanced"])
  complexity?: string

  @IsOptional()
  @IsEmail()
  @Transform(({ value }) => value?.trim().toLowerCase())
  userEmail?: string

  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  userName?: string
}

export class UpdateAgentRequestDto {
  @IsOptional()
  @IsEnum(["pending", "reviewing", "approved", "in-development", "completed", "rejected"])
  status?: string

  @IsOptional()
  @IsEnum(["basic", "intermediate", "advanced"])
  complexity?: string

  @IsOptional()
  @IsString()
  assignedTo?: string

  @IsOptional()
  @IsString()
  estimatedTime?: string

  @IsOptional()
  @IsString()
  completionNotes?: string
}

export class AgentRequestQueryDto {
  @IsOptional()
  @IsString()
  search?: string

  @IsOptional()
  @IsEnum(["pending", "reviewing", "approved", "in-development", "completed", "rejected"])
  status?: string

  @IsOptional()
  @IsEnum(["basic", "intermediate", "advanced"])
  complexity?: string

  @IsOptional()
  @IsString()
  userEmail?: string

  @IsOptional()
  @Transform(({ value }) => Number.parseInt(value))
  page?: number = 1

  @IsOptional()
  @Transform(({ value }) => Number.parseInt(value))
  limit?: number = 10
}
