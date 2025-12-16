import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common"
import type { Model } from "mongoose"
import type { EngineerRequest, EngineerRequestDocument } from "./engineer.schema"
import { InjectModel } from "@nestjs/mongoose"
import { CreateEngineerRequestDto, UpdateEngineerRequestDto, EngineerRequestQueryDto } from "./engineer.dto"
import { EmailService } from "../email/email.service"

@Injectable()
export class EngineerService {
  constructor(
    @InjectModel('EngineerRequest') private readonly engineerRequestModel: Model<EngineerRequestDocument>,
    private readonly emailService: EmailService
  ) {}

  async create(createEngineerRequestDto: CreateEngineerRequestDto): Promise<EngineerRequest> {
    try {
      const trackingId = `ENG-${Date.now()}`

      const createdRequest = new this.engineerRequestModel({
        ...createEngineerRequestDto,
        trackingId,
        createdAt: new Date(),
        lastUpdated: new Date(),
      })

      const savedRequest = await createdRequest.save()
      console.log(`🔧 New engineer request created: ${trackingId}`)

      // Send email notification
      try {
        await this.emailService.sendEngineerRequestNotification(savedRequest.toObject())
        console.log("📧 Engineer request notification email sent")
      } catch (emailError) {
        console.error("❌ Failed to send engineer request notification email:", emailError)
        // Don't fail the request creation if email fails
      }

      return savedRequest
    } catch (error) {
      console.error("❌ Error creating engineer request:", error)
      throw new BadRequestException("Failed to create engineer request")
    }
  }

  async findAll(
    query: EngineerRequestQueryDto,
  ): Promise<{ requests: EngineerRequest[]; total: number; page: number; totalPages: number }> {
    try {
      const { search, status, priority, page = 1, limit = 10 } = query
      const skip = (page - 1) * limit

      const filter: any = {}

      if (search) {
        filter.$or = [
          { description: { $regex: search, $options: "i" } },
          { trackingId: { $regex: search, $options: "i" } },
          { assignedEngineer: { $regex: search, $options: "i" } },
        ]
      }

      if (status) {
        filter.status = status
      }

      if (priority) {
        filter.priority = priority
      }

      const total = await this.engineerRequestModel.countDocuments(filter)
      const requests = await this.engineerRequestModel
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec()

      const totalPages = Math.ceil(total / limit)

      console.log(`📊 Retrieved ${requests.length} engineer requests (Page ${page}/${totalPages})`)

      return { requests, total, page, totalPages }
    } catch (error) {
      console.error("❌ Error fetching engineer requests:", error)
      throw new BadRequestException("Failed to fetch engineer requests")
    }
  }

  async findOne(id: string): Promise<EngineerRequest> {
    try {
      const request = await this.engineerRequestModel.findById(id).exec()
      if (!request) {
        throw new NotFoundException(`Engineer request with ID ${id} not found`)
      }
      console.log(`🔍 Retrieved engineer request: ${request.trackingId}`)
      return request
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error fetching engineer request:", error)
      throw new BadRequestException("Failed to fetch engineer request")
    }
  }

  async findByTrackingId(trackingId: string): Promise<EngineerRequest> {
    try {
      const request = await this.engineerRequestModel.findOne({ trackingId }).exec()
      if (!request) {
        throw new NotFoundException(`Engineer request with tracking ID ${trackingId} not found`)
      }
      return request
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error fetching engineer request by tracking ID:", error)
      throw new BadRequestException("Failed to fetch engineer request")
    }
  }

  async update(id: string, updateEngineerRequestDto: UpdateEngineerRequestDto): Promise<EngineerRequest> {
    try {
      const updatedRequest = await this.engineerRequestModel
        .findByIdAndUpdate(
          id,
          { ...updateEngineerRequestDto, lastUpdated: new Date() },
          { new: true, runValidators: true },
        )
        .exec()

      if (!updatedRequest) {
        throw new NotFoundException(`Engineer request with ID ${id} not found`)
      }

      console.log(`✏️  Engineer request updated: ${updatedRequest.trackingId}`)
      return updatedRequest
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error updating engineer request:", error)
      throw new BadRequestException("Failed to update engineer request")
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    try {
      const deletedRequest = await this.engineerRequestModel.findByIdAndDelete(id).exec()
      if (!deletedRequest) {
        throw new NotFoundException(`Engineer request with ID ${id} not found`)
      }
      console.log(`🗑️  Engineer request deleted: ${deletedRequest.trackingId}`)
      return { message: `Engineer request "${deletedRequest.trackingId}" has been successfully deleted` }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error deleting engineer request:", error)
      throw new BadRequestException("Failed to delete engineer request")
    }
  }

  async getStats(): Promise<any> {
    try {
      const totalRequests = await this.engineerRequestModel.countDocuments()
      const pendingRequests = await this.engineerRequestModel.countDocuments({ status: "pending" })
      const assignedRequests = await this.engineerRequestModel.countDocuments({ status: "assigned" })
      const inProgressRequests = await this.engineerRequestModel.countDocuments({ status: "in-progress" })
      const completedRequests = await this.engineerRequestModel.countDocuments({ status: "completed" })

      const highPriority = await this.engineerRequestModel.countDocuments({ priority: "high" })
      const mediumPriority = await this.engineerRequestModel.countDocuments({ priority: "medium" })
      const lowPriority = await this.engineerRequestModel.countDocuments({ priority: "low" })

      return {
        totalRequests,
        statusDistribution: {
          pending: pendingRequests,
          assigned: assignedRequests,
          inProgress: inProgressRequests,
          completed: completedRequests,
        },
        priorityDistribution: {
          high: highPriority,
          medium: mediumPriority,
          low: lowPriority,
        },
      }
    } catch (error) {
      console.error("❌ Error fetching engineer stats:", error)
      throw new BadRequestException("Failed to fetch statistics")
    }
  }
}
