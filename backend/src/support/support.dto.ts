import { IsString, IsEmail, IsOptional, IsNotEmpty, MinLength, MaxLength, IsEnum } from "class-validator"
import { Transform } from "class-transformer"

export class CreateSupportTicketDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2, { message: "Name must be at least 2 characters long" })
  @MaxLength(100, { message: "Name must not exceed 100 characters" })
  @Transform(({ value }) => value?.trim())
  name: string

  @IsEmail({}, { message: "Please provide a valid email address" })
  @IsNotEmpty()
  @Transform(({ value }) => value?.trim().toLowerCase())
  email: string

  @IsString()
  @IsNotEmpty()
  @MinLength(5, { message: "Subject must be at least 5 characters long" })
  @MaxLength(200, { message: "Subject must not exceed 200 characters" })
  @Transform(({ value }) => value?.trim())
  subject: string

  @IsString()
  @IsNotEmpty()
  @MinLength(20, { message: "Message must be at least 20 characters long" })
  @MaxLength(2000, { message: "Message must not exceed 2000 characters" })
  @Transform(({ value }) => value?.trim())
  message: string

  @IsOptional()
  @IsEnum(["low", "medium", "high"])
  priority?: string
}

export class UpdateSupportTicketDto {
  @IsOptional()
  @IsEnum(["open", "in-progress", "resolved", "closed"])
  status?: string

  @IsOptional()
  @IsEnum(["low", "medium", "high"])
  priority?: string

  @IsOptional()
  @IsString()
  assignedTo?: string

  @IsOptional()
  @IsString({ each: true })
  tags?: string[]
}

export class SupportTicketQueryDto {
  @IsOptional()
  @IsString()
  search?: string

  @IsOptional()
  @IsEnum(["open", "in-progress", "resolved", "closed"])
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
