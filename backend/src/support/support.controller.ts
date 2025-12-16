import { Controller, Get, Post, Patch, Param, Delete, Query, HttpStatus, HttpCode, Body } from "@nestjs/common"
import { SupportService } from "./support.service"
import { CreateSupportTicketDto, UpdateSupportTicketDto, SupportTicketQueryDto } from "./support.dto"

@Controller("support")
export class SupportController {
  constructor(private readonly supportService: SupportService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createSupportTicketDto: CreateSupportTicketDto) {
    console.log("📝 Creating new support ticket:", createSupportTicketDto.subject)
    const ticket = await this.supportService.create(createSupportTicketDto)

    return {
      success: true,
      message: "Support ticket created successfully",
      data: ticket,
    }
  }

  @Get()
  async findAll(@Query() query: SupportTicketQueryDto) {
    console.log('📋 Fetching support tickets with query:', query);
    const result = await this.supportService.findAll(query);
    
    return {
      success: true,
      message: 'Support tickets retrieved successfully',
      data: result.tickets,
      pagination: {
        total: result.total,
        page: result.page,
        totalPages: result.totalPages,
        limit: query.limit || 10,
      },
    };
  }

  @Get("stats")
  async getStats() {
    console.log("📊 Fetching support statistics")
    const stats = await this.supportService.getStats()

    return {
      success: true,
      message: "Statistics retrieved successfully",
      data: stats,
    }
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    console.log('🔍 Fetching support ticket by ID:', id);
    const ticket = await this.supportService.findOne(id);
    
    return {
      success: true,
      message: 'Support ticket retrieved successfully',
      data: ticket,
    };
  }

  @Patch(":id")
  async update(@Param('id') id: string, updateSupportTicketDto: UpdateSupportTicketDto) {
    console.log("✏️  Updating support ticket:", id)
    const ticket = await this.supportService.update(id, updateSupportTicketDto)

    return {
      success: true,
      message: "Support ticket updated successfully",
      data: ticket,
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    console.log('🗑️  Deleting support ticket:', id);
    const result = await this.supportService.remove(id);
    
    return {
      success: true,
      message: result.message,
    };
  }
}
