import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common"
import type { Model } from "mongoose"
import type { SupportTicket, SupportTicketDocument } from "./support.schema"
import { InjectModel } from "@nestjs/mongoose"
import { CreateSupportTicketDto, UpdateSupportTicketDto, SupportTicketQueryDto } from "./support.dto"
import { EmailService } from "../email/email.service"

@Injectable()
export class SupportService {
  constructor(
    @InjectModel('SupportTicket') private readonly supportTicketModel: Model<SupportTicketDocument>,
    private readonly emailService: EmailService
  ) {}

  async create(createSupportTicketDto: CreateSupportTicketDto): Promise<SupportTicket> {
    try {
      const createdTicket = new this.supportTicketModel({
        ...createSupportTicketDto,
        createdAt: new Date(),
        lastUpdated: new Date(),
      })

      const savedTicket = await createdTicket.save()
      console.log(`🎫 New support ticket created: ${savedTicket.subject} (ID: ${savedTicket._id})`)

      // Send email notification
      try {
        await this.emailService.sendSupportTicketNotification(savedTicket.toObject())
        console.log("📧 Support ticket notification email sent")
      } catch (emailError) {
        console.error("❌ Failed to send support ticket notification email:", emailError)
        // Don't fail the ticket creation if email fails
      }

      return savedTicket
    } catch (error) {
      console.error("❌ Error creating support ticket:", error)
      throw new BadRequestException("Failed to create support ticket")
    }
  }

  async findAll(
    query: SupportTicketQueryDto,
  ): Promise<{ tickets: SupportTicket[]; total: number; page: number; totalPages: number }> {
    try {
      const { search, status, priority, page = 1, limit = 10 } = query
      const skip = (page - 1) * limit

      // Build filter object
      const filter: any = {}

      if (search) {
        filter.$or = [
          { subject: { $regex: search, $options: "i" } },
          { message: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
          { name: { $regex: search, $options: "i" } },
        ]
      }

      if (status) {
        filter.status = status
      }

      if (priority) {
        filter.priority = priority
      }

      // Get total count for pagination
      const total = await this.supportTicketModel.countDocuments(filter)

      // Get tickets with pagination
      const tickets = await this.supportTicketModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).exec()

      const totalPages = Math.ceil(total / limit)

      console.log(`📊 Retrieved ${tickets.length} support tickets (Page ${page}/${totalPages})`)

      return {
        tickets,
        total,
        page,
        totalPages,
      }
    } catch (error) {
      console.error("❌ Error fetching support tickets:", error)
      throw new BadRequestException("Failed to fetch support tickets")
    }
  }

  async findOne(id: string): Promise<SupportTicket> {
    try {
      const ticket = await this.supportTicketModel.findById(id).exec()

      if (!ticket) {
        throw new NotFoundException(`Support ticket with ID ${id} not found`)
      }

      console.log(`🔍 Retrieved support ticket: ${ticket.subject}`)
      return ticket
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error fetching support ticket:", error)
      throw new BadRequestException("Failed to fetch support ticket")
    }
  }

  async update(id: string, updateSupportTicketDto: UpdateSupportTicketDto): Promise<SupportTicket> {
    try {
      const updatedTicket = await this.supportTicketModel
        .findByIdAndUpdate(
          id,
          { ...updateSupportTicketDto, lastUpdated: new Date() },
          { new: true, runValidators: true },
        )
        .exec()

      if (!updatedTicket) {
        throw new NotFoundException(`Support ticket with ID ${id} not found`)
      }

      console.log(`✏️  Support ticket updated: ${updatedTicket.subject}`)
      return updatedTicket
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error updating support ticket:", error)
      throw new BadRequestException("Failed to update support ticket")
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    try {
      const deletedTicket = await this.supportTicketModel.findByIdAndDelete(id).exec()

      if (!deletedTicket) {
        throw new NotFoundException(`Support ticket with ID ${id} not found`)
      }

      console.log(`🗑️  Support ticket deleted: ${deletedTicket.subject}`)
      return { message: `Support ticket "${deletedTicket.subject}" has been successfully deleted` }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error deleting support ticket:", error)
      throw new BadRequestException("Failed to delete support ticket")
    }
  }

  async getStats(): Promise<any> {
    try {
      const totalTickets = await this.supportTicketModel.countDocuments()
      const openTickets = await this.supportTicketModel.countDocuments({ status: "open" })
      const inProgressTickets = await this.supportTicketModel.countDocuments({ status: "in-progress" })
      const resolvedTickets = await this.supportTicketModel.countDocuments({ status: "resolved" })
      const closedTickets = await this.supportTicketModel.countDocuments({ status: "closed" })

      // Priority distribution
      const highPriority = await this.supportTicketModel.countDocuments({ priority: "high" })
      const mediumPriority = await this.supportTicketModel.countDocuments({ priority: "medium" })
      const lowPriority = await this.supportTicketModel.countDocuments({ priority: "low" })

      return {
        totalTickets,
        statusDistribution: {
          open: openTickets,
          inProgress: inProgressTickets,
          resolved: resolvedTickets,
          closed: closedTickets,
        },
        priorityDistribution: {
          high: highPriority,
          medium: mediumPriority,
          low: lowPriority,
        },
      }
    } catch (error) {
      console.error("❌ Error fetching support stats:", error)
      throw new BadRequestException("Failed to fetch statistics")
    }
  }
}
