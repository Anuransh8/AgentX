import { IsString, IsArray, IsOptional, IsNotEmpty, MinLength, MaxLength, IsEnum } from "class-validator"
import { Transform } from "class-transformer"

export class CreateAgentDto {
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

  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  functions?: string[]

  @IsString()
  @IsNotEmpty()
  @MinLength(20, { message: "Description must be at least 20 characters long" })
  @MaxLength(2000, { message: "Description must not exceed 2000 characters" })
  @Transform(({ value }) => value?.trim())
  description: string

  @IsOptional()
  @IsEnum(["active", "inactive", "pending"])
  status?: string
}

export class UpdateAgentDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  @Transform(({ value }) => value?.trim())
  name?: string

  @IsOptional()
  @IsString()
  @MinLength(10)
  @MaxLength(500)
  @Transform(({ value }) => value?.trim())
  purpose?: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  functions?: string[]

  @IsOptional()
  @IsString()
  @MinLength(20)
  @MaxLength(2000)
  @Transform(({ value }) => value?.trim())
  description?: string

  @IsOptional()
  @IsEnum(["active", "inactive", "pending"])
  status?: string
}

export class AgentQueryDto {
  @IsOptional()
  @IsString()
  search?: string

  @IsOptional()
  @IsEnum(["active", "inactive", "pending"])
  status?: string

  @IsOptional()
  @Transform(({ value }) => Number.parseInt(value))
  page?: number = 1

  @IsOptional()
  @Transform(({ value }) => Number.parseInt(value))
  limit?: number = 10
}
