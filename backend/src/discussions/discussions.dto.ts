import { IsString, IsOptional, IsNotEmpty, MinLength, MaxLength, IsEnum, IsEmail, IsArray } from "class-validator"
import { Transform } from "class-transformer"

export class CreateDiscussionDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(5, { message: "Title must be at least 5 characters long" })
  @MaxLength(200, { message: "Title must not exceed 200 characters" })
  @Transform(({ value }) => value?.trim())
  title: string

  @IsString()
  @IsNotEmpty()
  @MinLength(10, { message: "Message must be at least 10 characters long" })
  @MaxLength(2000, { message: "Message must not exceed 2000 characters" })
  @Transform(({ value }) => value?.trim())
  message: string

  @IsOptional()
  @IsEmail()
  @Transform(({ value }) => value?.trim().toLowerCase())
  userEmail?: string

  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  userName?: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[]
}

export class UpdateDiscussionDto {
  @IsOptional()
  @IsString()
  @MinLength(5)
  @MaxLength(200)
  @Transform(({ value }) => value?.trim())
  title?: string

  @IsOptional()
  @IsEnum(["open", "resolved", "closed"])
  status?: string

  @IsOptional()
  @IsString()
  assignedTo?: string

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[]
}

export class AddMessageDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(5, { message: "Message must be at least 5 characters long" })
  @MaxLength(2000, { message: "Message must not exceed 2000 characters" })
  @Transform(({ value }) => value?.trim())
  message: string

  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.trim())
  userName?: string

  @IsOptional()
  @IsEmail()
  @Transform(({ value }) => value?.trim().toLowerCase())
  userEmail?: string
}

export class DiscussionQueryDto {
  @IsOptional()
  @IsString()
  search?: string

  @IsOptional()
  @IsEnum(["open", "resolved", "closed"])
  status?: string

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
