import { Controller, Get, Post, Patch, Param, Delete, Query, HttpStatus, HttpCode, Body } from "@nestjs/common"
import { AgentsService } from "./agents.service"
import { CreateAgentDto, UpdateAgentDto, AgentQueryDto } from "./agents.dto"

@Controller("agents")
export class AgentsController {
  constructor(private readonly agentsService: AgentsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createAgentDto: CreateAgentDto) {
    console.log("📝 Creating new agent:", createAgentDto.name)
    const agent = await this.agentsService.create(createAgentDto)

    return {
      success: true,
      message: "Agent created successfully",
      data: agent,
    }
  }

  @Get()
  async findAll(@Query() query: AgentQueryDto) {
    console.log("📋 Fetching agents with query:", query)
    const result = await this.agentsService.findAll(query)

    return {
      success: true,
      message: "Agents retrieved successfully",
      data: result.agents,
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
    console.log("📊 Fetching agent statistics")
    const stats = await this.agentsService.getStats()

    return {
      success: true,
      message: "Statistics retrieved successfully",
      data: stats,
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    console.log('🔍 Fetching agent by ID:', id);
    const agent = await this.agentsService.findOne(id);
    
    return {
      success: true,
      message: 'Agent retrieved successfully',
      data: agent,
    };
  }

  @Patch(":id")
  async update(@Param('id') id: string, updateAgentDto: UpdateAgentDto) {
    console.log("✏️  Updating agent:", id)
    const agent = await this.agentsService.update(id, updateAgentDto)

    return {
      success: true,
      message: "Agent updated successfully",
      data: agent,
    }
  }

  @Patch(":id/toggle-status")
  async toggleStatus(@Param('id') id: string) {
    console.log("🔄 Toggling agent status:", id)
    const agent = await this.agentsService.toggleStatus(id)

    return {
      success: true,
      message: `Agent status changed to ${agent.status}`,
      data: agent,
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    console.log('🗑️  Deleting agent:', id);
    const result = await this.agentsService.remove(id);
    
    return {
      success: true,
      message: result.message,
    };
  }
}
