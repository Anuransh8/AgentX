import { Controller, Get, Post, Patch, Param, Delete, HttpStatus, HttpCode, Query, Body } from "@nestjs/common"
import { DiscussionsService } from "./discussions.service"
import { CreateDiscussionDto, UpdateDiscussionDto, AddMessageDto, DiscussionQueryDto } from "./discussions.dto"

@Controller("discussions")
export class DiscussionsController {
  constructor(private readonly discussionsService: DiscussionsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createDiscussionDto: CreateDiscussionDto) {
    console.log("📝 Creating new discussion:", createDiscussionDto.title)
    const discussion = await this.discussionsService.create(createDiscussionDto)

    return {
      success: true,
      message: "Discussion created successfully",
      data: discussion,
    }
  }

  @Get()
  async findAll(@Query() query: DiscussionQueryDto) {
    console.log("📋 Fetching discussions with query:", query)
    const result = await this.discussionsService.findAll(query)

    return {
      success: true,
      message: "Discussions retrieved successfully",
      data: result.discussions,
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
    console.log("📊 Fetching discussion statistics")
    const stats = await this.discussionsService.getStats()

    return {
      success: true,
      message: "Statistics retrieved successfully",
      data: stats,
    }
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    console.log("🔍 Fetching discussion by ID:", id)
    const discussion = await this.discussionsService.findOne(id)

    return {
      success: true,
      message: "Discussion retrieved successfully",
      data: discussion,
    }
  }

  @Post(":id/messages")
  @HttpCode(HttpStatus.CREATED)
  async addMessage(@Param("id") id: string, addMessageDto: AddMessageDto) {
    console.log("💬 Adding message to discussion:", id)
    const discussion = await this.discussionsService.addMessage(id, addMessageDto)

    return {
      success: true,
      message: "Message added successfully",
      data: discussion,
    }
  }

  @Patch(":id")
  async update(@Param("id") id: string, updateDiscussionDto: UpdateDiscussionDto) {
    console.log("✏️  Updating discussion:", id)
    const discussion = await this.discussionsService.update(id, updateDiscussionDto)

    return {
      success: true,
      message: "Discussion updated successfully",
      data: discussion,
    }
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    console.log("🗑️  Deleting discussion:", id)
    const result = await this.discussionsService.remove(id)

    return {
      success: true,
      message: result.message,
    }
  }
}
