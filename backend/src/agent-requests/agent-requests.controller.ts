import { Controller, Get, Post, Patch, Delete, Param, Query, HttpStatus, HttpCode } from "@nestjs/common"
import { Body } from "@nestjs/common"
import { AgentRequestsService } from "./agent-requests.service"
import { CreateAgentRequestDto, UpdateAgentRequestDto, AgentRequestQueryDto } from "./agent-requests.dto"

@Controller("agent-requests")
export class AgentRequestsController {
  constructor(private readonly agentRequestsService: AgentRequestsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createAgentRequestDto: CreateAgentRequestDto) {
    console.log("📝 Creating new agent request:", createAgentRequestDto.name)
    const request = await this.agentRequestsService.create(createAgentRequestDto)

    return {
      success: true,
      message: "Agent request submitted successfully",
      data: request,
    }
  }

  @Get()
  async findAll(@Query() query: AgentRequestQueryDto) {
    console.log("📋 Fetching agent requests with query:", query)
    const result = await this.agentRequestsService.findAll(query)

    return {
      success: true,
      message: "Agent requests retrieved successfully",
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
    console.log("📊 Fetching agent request statistics")
    const stats = await this.agentRequestsService.getStats()

    return {
      success: true,
      message: "Statistics retrieved successfully",
      data: stats,
    }
  }

  @Get("request/:requestId")
  async findByRequestId(@Param("requestId") requestId: string) {
    console.log("🔍 Fetching agent request by request ID:", requestId)
    const request = await this.agentRequestsService.findByRequestId(requestId)

    return {
      success: true,
      message: "Agent request retrieved successfully",
      data: request,
    }
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    console.log("🔍 Fetching agent request by ID:", id)
    const request = await this.agentRequestsService.findOne(id)

    return {
      success: true,
      message: "Agent request retrieved successfully",
      data: request,
    }
  }

  @Patch(":id")
  async update(@Param("id") id: string, updateAgentRequestDto: UpdateAgentRequestDto) {
    console.log("✏️  Updating agent request:", id)
    const request = await this.agentRequestsService.update(id, updateAgentRequestDto)

    return {
      success: true,
      message: "Agent request updated successfully",
      data: request,
    }
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    console.log("🗑️  Deleting agent request:", id)
    const result = await this.agentRequestsService.remove(id)

    return {
      success: true,
      message: result.message,
    }
  }
}
