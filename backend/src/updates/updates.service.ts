import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common"
import type { Model } from "mongoose"
import type { AgentUpdate, AgentUpdateDocument } from "./updates.schema"
import { InjectModel } from "@nestjs/mongoose"
import { CreateAgentUpdateDto, UpdateAgentUpdateDto, AgentUpdateQueryDto } from "./updates.dto"
import { EmailService } from "../email/email.service"

@Injectable()
export class UpdatesService {
  constructor(
    @InjectModel('AgentUpdate') private readonly agentUpdateModel: Model<AgentUpdateDocument>,
    private readonly emailService: EmailService
  ) {}

  async create(createAgentUpdateDto: CreateAgentUpdateDto): Promise<AgentUpdate> {
    try {
      const requestId = `UPD-${Date.now()}`

      const createdUpdate = new this.agentUpdateModel({
        ...createAgentUpdateDto,
        requestId,
        createdAt: new Date(),
        lastUpdated: new Date(),
      })

      const savedUpdate = await createdUpdate.save()
      console.log(`🔄 New agent update request created: ${requestId} for ${savedUpdate.agentName}`)

      // Send email notification
      try {
        await this.emailService.sendAgentUpdateNotification(savedUpdate.toObject())
        console.log("📧 Agent update notification email sent")
      } catch (emailError) {
        console.error("❌ Failed to send agent update notification email:", emailError)
        // Don't fail the update creation if email fails
      }

      return savedUpdate
    } catch (error) {
      console.error("❌ Error creating agent update request:", error)
      throw new BadRequestException("Failed to create agent update request")
    }
  }

  async findAll(
    query: AgentUpdateQueryDto,
  ): Promise<{ updates: AgentUpdate[]; total: number; page: number; totalPages: number }> {
    try {
      const { search, agentName, status, urgency, page = 1, limit = 10 } = query
      const skip = (page - 1) * limit

      const filter: any = {}

      if (search) {
        filter.$or = [
          { agentName: { $regex: search, $options: "i" } },
          { changes: { $regex: search, $options: "i" } },
          { currentStatus: { $regex: search, $options: "i" } },
          { requestId: { $regex: search, $options: "i" } },
        ]
      }

      if (agentName) {
        filter.agentName = { $regex: agentName, $options: "i" }
      }

      if (status) {
        filter.status = status
      }

      if (urgency) {
        filter.urgency = urgency
      }

      const total = await this.agentUpdateModel.countDocuments(filter)
      const updates = await this.agentUpdateModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).exec()

      const totalPages = Math.ceil(total / limit)

      return { updates, total, page, totalPages }
    } catch (error) {
      console.error("❌ Error fetching agent update requests:", error)
      throw new BadRequestException("Failed to fetch agent update requests")
    }
  }

  async findOne(id: string): Promise<AgentUpdate> {
    try {
      const update = await this.agentUpdateModel.findById(id).exec()
      if (!update) {
        throw new NotFoundException(`Agent update request with ID ${id} not found`)
      }
      return update
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      throw new BadRequestException("Failed to fetch agent update request")
    }
  }

  async findByRequestId(requestId: string): Promise<AgentUpdate> {
    try {
      const update = await this.agentUpdateModel.findOne({ requestId }).exec()
      if (!update) {
        throw new NotFoundException(`Agent update request with ID ${requestId} not found`)
      }
      return update
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      throw new BadRequestException("Failed to fetch agent update request")
    }
  }

  async update(id: string, updateAgentUpdateDto: UpdateAgentUpdateDto): Promise<AgentUpdate> {
    try {
      const updatedRequest = await this.agentUpdateModel
        .findByIdAndUpdate(id, { ...updateAgentUpdateDto, lastUpdated: new Date() }, { new: true, runValidators: true })
        .exec()

      if (!updatedRequest) {
        throw new NotFoundException(`Agent update request with ID ${id} not found`)
      }

      return updatedRequest
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      throw new BadRequestException("Failed to update agent update request")
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    try {
      const deletedUpdate = await this.agentUpdateModel.findByIdAndDelete(id).exec()
      if (!deletedUpdate) {
        throw new NotFoundException(`Agent update request with ID ${id} not found`)
      }
      return { message: `Agent update request "${deletedUpdate.requestId}" has been successfully deleted` }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      throw new BadRequestException("Failed to delete agent update request")
    }
  }

  async getStats(): Promise<any> {
    try {
      const totalUpdates = await this.agentUpdateModel.countDocuments()
      const pendingUpdates = await this.agentUpdateModel.countDocuments({ status: "pending" })
      const reviewingUpdates = await this.agentUpdateModel.countDocuments({ status: "reviewing" })
      const approvedUpdates = await this.agentUpdateModel.countDocuments({ status: "approved" })
      const inProgressUpdates = await this.agentUpdateModel.countDocuments({ status: "in-progress" })
      const completedUpdates = await this.agentUpdateModel.countDocuments({ status: "completed" })
      const rejectedUpdates = await this.agentUpdateModel.countDocuments({ status: "rejected" })

      const highUrgency = await this.agentUpdateModel.countDocuments({ urgency: "high" })
      const mediumUrgency = await this.agentUpdateModel.countDocuments({ urgency: "medium" })
      const lowUrgency = await this.agentUpdateModel.countDocuments({ urgency: "low" })

      const agentStats = await this.agentUpdateModel.aggregate([
        { $group: { _id: "$agentName", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ])

      return {
        totalUpdates,
        statusDistribution: {
          pending: pendingUpdates,
          reviewing: reviewingUpdates,
          approved: approvedUpdates,
          inProgress: inProgressUpdates,
          completed: completedUpdates,
          rejected: rejectedUpdates,
        },
        urgencyDistribution: {
          high: highUrgency,
          medium: mediumUrgency,
          low: lowUrgency,
        },
        topAgentsForUpdates: agentStats,
      }
    } catch (error) {
      console.error("❌ Error fetching agent update stats:", error)
      throw new BadRequestException("Failed to fetch statistics")
    }
  }
}
