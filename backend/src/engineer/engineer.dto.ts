import { IsString, IsOptional, IsNotEmpty, MinLength, MaxLength, IsEnum, IsArray } from "class-validator"
import { Transform } from "class-transformer"

export class CreateEngineerRequestDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(20, { message: "Description must be at least 20 characters long" })
  @MaxLength(2000, { message: "Description must not exceed 2000 characters" })
  @Transform(({ value }) => value?.trim())
  description: string

  @IsOptional()
  @IsEnum(["low", "medium", "high"])
  priority?: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  attachments?: string[]
}

export class UpdateEngineerRequestDto {
  @IsOptional()
  @IsEnum(["pending", "assigned", "in-progress", "completed", "cancelled"])
  status?: string

  @IsOptional()
  @IsEnum(["low", "medium", "high"])
  priority?: string

  @IsOptional()
  @IsString()
  assignedEngineer?: string

  @IsOptional()
  @IsString()
  estimatedHours?: string

  @IsOptional()
  @IsString()
  completionNotes?: string
}

export class EngineerRequestQueryDto {
  @IsOptional()
  @IsString()
  search?: string

  @IsOptional()
  @IsEnum(["pending", "assigned", "in-progress", "completed", "cancelled"])
  status?: string

  @IsOptional()
  @IsEnum(["low", "medium", "high"])
  priority?: string

  @IsOptional()
  @Transform(({ value }) => Number.parseInt(value))
  page?: number = 1

  @IsOptional()
  @Transform(({ value }) => Number.parseInt(value))
  limit?: number = 10
}
