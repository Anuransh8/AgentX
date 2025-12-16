import { IsString, IsOptional, IsNotEmpty, MinLength, MaxLength, IsEnum } from "class-validator"
import { Transform } from "class-transformer"

export class CreateAgentUpdateDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2, { message: "Agent name must be at least 2 characters long" })
  @MaxLength(100, { message: "Agent name must not exceed 100 characters" })
  @Transform(({ value }) => value?.trim())
  agentName: string

  @IsString()
  @IsNotEmpty()
  @MinLength(5, { message: "Current status must be at least 5 characters long" })
  @MaxLength(500, { message: "Current status must not exceed 500 characters" })
  @Transform(({ value }) => value?.trim())
  currentStatus: string

  @IsString()
  @IsNotEmpty()
  @MinLength(10, { message: "Changes description must be at least 10 characters long" })
  @MaxLength(2000, { message: "Changes description must not exceed 2000 characters" })
  @Transform(({ value }) => value?.trim())
  changes: string

  @IsOptional()
  @IsEnum(["low", "medium", "high"])
  urgency?: string
}

export class UpdateAgentUpdateDto {
  @IsOptional()
  @IsEnum(["pending", "reviewing", "approved", "in-progress", "completed", "rejected"])
  status?: string

  @IsOptional()
  @IsEnum(["low", "medium", "high"])
  urgency?: string

  @IsOptional()
  @IsString()
  assignedTo?: string

  @IsOptional()
  @IsString()
  reviewNotes?: string

  @IsOptional()
  @IsString()
  completionNotes?: string
}

export class AgentUpdateQueryDto {
  @IsOptional()
  @IsString()
  search?: string

  @IsOptional()
  @IsString()
  agentName?: string

  @IsOptional()
  @IsEnum(["pending", "reviewing", "approved", "in-progress", "completed", "rejected"])
  status?: string

  @IsOptional()
  @IsEnum(["low", "medium", "high"])
  urgency?: string

  @IsOptional()
  @Transform(({ value }) => Number.parseInt(value))
  page?: number = 1

  @IsOptional()
  @Transform(({ value }) => Number.parseInt(value))
  limit?: number = 10
}
