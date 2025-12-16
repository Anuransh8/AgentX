import { Controller, Get, Post, Patch, Param, Delete, Query, HttpStatus, HttpCode, Body } from "@nestjs/common"
import { EngineerService } from "./engineer.service"
import { CreateEngineerRequestDto, UpdateEngineerRequestDto, EngineerRequestQueryDto } from "./engineer.dto"

@Controller("engineer")
export class EngineerController {
  constructor(private readonly engineerService: EngineerService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createEngineerRequestDto: CreateEngineerRequestDto) {
    console.log("📝 Creating new engineer request")
    const request = await this.engineerService.create(createEngineerRequestDto)

    return {
      success: true,
      message: "Engineer request submitted successfully",
      data: request,
    }
  }

  @Get()
  async findAll(@Query() query: EngineerRequestQueryDto) {
    console.log("📋 Fetching engineer requests with query:", query)
    const result = await this.engineerService.findAll(query)

    return {
      success: true,
      message: "Engineer requests retrieved successfully",
      data: result.requests,
      pagination: {
        total: result.total,
        page: result.page,
        totalPages: result.totalPages,
        limit: query.limit || 10,
      },
    }
  }

  @Get("stats")
  async getStats() {
    console.log("📊 Fetching engineer statistics")
    const stats = await this.engineerService.getStats()

    return {
      success: true,
      message: "Statistics retrieved successfully",
      data: stats,
    }
  }

  @Get("tracking/:trackingId")
  async findByTrackingId(@Param("trackingId") trackingId: string) {
    console.log("🔍 Fetching engineer request by tracking ID:", trackingId)
    const request = await this.engineerService.findByTrackingId(trackingId)

    return {
      success: true,
      message: "Engineer request retrieved successfully",
      data: request,
    }
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    console.log("🔍 Fetching engineer request by ID:", id)
    const request = await this.engineerService.findOne(id)

    return {
      success: true,
      message: "Engineer request retrieved successfully",
      data: request,
    }
  }

  @Patch(":id")
  async update(@Param("id") id: string, updateEngineerRequestDto: UpdateEngineerRequestDto) {
    console.log("✏️  Updating engineer request:", id)
    const request = await this.engineerService.update(id, updateEngineerRequestDto)

    return {
      success: true,
      message: "Engineer request updated successfully",
      data: request,
    }
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    console.log("🗑️  Deleting engineer request:", id)
    const result = await this.engineerService.remove(id)

    return {
      success: true,
      message: result.message,
    }
  }
}
