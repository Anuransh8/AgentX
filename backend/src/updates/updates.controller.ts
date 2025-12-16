import { Controller, Get, Post, Patch, Param, Delete, HttpStatus, HttpCode } from "@nestjs/common"
import { Body } from "@nestjs/common"
import { UpdatesService } from "./updates.service"
import { CreateAgentUpdateDto, UpdateAgentUpdateDto, AgentUpdateQueryDto } from "./updates.dto"

@Controller("updates")
export class UpdatesController {
  constructor(private readonly updatesService: UpdatesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createAgentUpdateDto: CreateAgentUpdateDto) {
    console.log("📝 Creating new agent update request for:", createAgentUpdateDto.agentName)
    const update = await this.updatesService.create(createAgentUpdateDto)

    return {
      success: true,
      message: "Agent update request submitted successfully",
      data: update,
    }
  }

  @Get()
  async findAll(query: AgentUpdateQueryDto) {
    console.log("📋 Fetching agent update requests with query:", query)
    const result = await this.updatesService.findAll(query)

    return {
      success: true,
      message: "Agent update requests retrieved successfully",
      data: result.updates,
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
    console.log("📊 Fetching agent update statistics")
    const stats = await this.updatesService.getStats()

    return {
      success: true,
      message: "Statistics retrieved successfully",
      data: stats,
    }
  }

  @Get("request/:requestId")
  async findByRequestId(@Param("requestId") requestId: string) {
    console.log("🔍 Fetching agent update request by request ID:", requestId)
    const update = await this.updatesService.findByRequestId(requestId)

    return {
      success: true,
      message: "Agent update request retrieved successfully",
      data: update,
    }
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    console.log("🔍 Fetching agent update request by ID:", id)
    const update = await this.updatesService.findOne(id)

    return {
      success: true,
      message: "Agent update request retrieved successfully",
      data: update,
    }
  }

  @Patch(":id")
  async update(@Param("id") id: string, updateAgentUpdateDto: UpdateAgentUpdateDto) {
    console.log("✏️  Updating agent update request:", id)
    const update = await this.updatesService.update(id, updateAgentUpdateDto)

    return {
      success: true,
      message: "Agent update request updated successfully",
      data: update,
    }
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    console.log("🗑️  Deleting agent update request:", id)
    const result = await this.updatesService.remove(id)

    return {
      success: true,
      message: result.message,
    }
  }
}
