import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common"
import type { Model } from "mongoose"
import type { AgentRequest, AgentRequestDocument } from "./agent-requests.schema"
import { InjectModel } from "@nestjs/mongoose"
import { CreateAgentRequestDto, UpdateAgentRequestDto, AgentRequestQueryDto } from "./agent-requests.dto"
import { EmailService } from "../email/email.service"

@Injectable()
export class AgentRequestsService {
  constructor(
    @InjectModel('AgentRequest') private readonly agentRequestModel: Model<AgentRequestDocument>,
    private readonly emailService: EmailService,
  ) {}

  async create(createAgentRequestDto: CreateAgentRequestDto): Promise<AgentRequest> {
    try {
      const requestId = `REQ-${Date.now()}`

      const createdRequest = new this.agentRequestModel({
        ...createAgentRequestDto,
        requestId,
        createdAt: new Date(),
        lastUpdated: new Date(),
      })

      const savedRequest = await createdRequest.save()
      console.log(`📝 New agent request created: ${requestId} for ${savedRequest.name}`)

      // Send email notification to admin
      try {
        await this.emailService.sendAgentRequestNotification(savedRequest.toObject())
        console.log("📧 Agent request notification email sent to admin")
      } catch (emailError) {
        console.error("❌ Failed to send agent request notification email:", emailError)
      }

      return savedRequest
    } catch (error) {
      console.error("❌ Error creating agent request:", error)
      throw new BadRequestException("Failed to create agent request")
    }
  }

  async findAll(
    query: AgentRequestQueryDto,
  ): Promise<{ requests: AgentRequest[]; total: number; page: number; totalPages: number }> {
    try {
      const { search, status, complexity, userEmail, page = 1, limit = 10 } = query
      const skip = (page - 1) * limit

      const filter: any = {}

      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { purpose: { $regex: search, $options: "i" } },
          { requirements: { $regex: search, $options: "i" } },
          { requestId: { $regex: search, $options: "i" } },
        ]
      }

      if (status) {
        filter.status = status
      }

      if (complexity) {
        filter.complexity = complexity
      }

      if (userEmail) {
        filter.userEmail = userEmail
      }

      const total = await this.agentRequestModel.countDocuments(filter)
      const requests = await this.agentRequestModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).exec()

      const totalPages = Math.ceil(total / limit)

      console.log(`📊 Retrieved ${requests.length} agent requests (Page ${page}/${totalPages})`)

      return { requests, total, page, totalPages }
    } catch (error) {
      console.error("❌ Error fetching agent requests:", error)
      throw new BadRequestException("Failed to fetch agent requests")
    }
  }

  async findOne(id: string): Promise<AgentRequest> {
    try {
      const request = await this.agentRequestModel.findById(id).exec()
      if (!request) {
        throw new NotFoundException(`Agent request with ID ${id} not found`)
      }
      return request
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      throw new BadRequestException("Failed to fetch agent request")
    }
  }

  async findByRequestId(requestId: string): Promise<AgentRequest> {
    try {
      const request = await this.agentRequestModel.findOne({ requestId }).exec()
      if (!request) {
        throw new NotFoundException(`Agent request with ID ${requestId} not found`)
      }
      return request
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      throw new BadRequestException("Failed to fetch agent request")
    }
  }

  async update(id: string, updateAgentRequestDto: UpdateAgentRequestDto): Promise<AgentRequest> {
    try {
      const existingRequest = await this.agentRequestModel.findById(id).exec()
      if (!existingRequest) {
        throw new NotFoundException(`Agent request with ID ${id} not found`)
      }

      const updatedRequest = await this.agentRequestModel
        .findByIdAndUpdate(
          id,
          { ...updateAgentRequestDto, lastUpdated: new Date() },
          { new: true, runValidators: true },
        )
        .exec()

      // If status changed to approved, send acceptance email to user
      if (updateAgentRequestDto.status === "approved" && existingRequest.status !== "approved") {
        if (existingRequest.userEmail) {
          try {
            const userData = {
              firstName: existingRequest.userName?.split(" ")[0] || "User",
              email: existingRequest.userEmail,
            }

            await this.emailService.sendAgentRequestAcceptedEmail(userData, updatedRequest.toObject())
            console.log(`📧 Agent request acceptance email sent to ${existingRequest.userEmail}`)
          } catch (emailError) {
            console.error("❌ Failed to send agent request acceptance email:", emailError)
          }
        }
      }

      console.log(`✏️ Agent request updated: ${updatedRequest.requestId} - Status: ${updatedRequest.status}`)
      return updatedRequest
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      throw new BadRequestException("Failed to update agent request")
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    try {
      const deletedRequest = await this.agentRequestModel.findByIdAndDelete(id).exec()
      if (!deletedRequest) {
        throw new NotFoundException(`Agent request with ID ${id} not found`)
      }
      return { message: `Agent request "${deletedRequest.requestId}" has been successfully deleted` }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      throw new BadRequestException("Failed to delete agent request")
    }
  }

  async getStats(): Promise<any> {
    try {
      const totalRequests = await this.agentRequestModel.countDocuments()
      const pendingRequests = await this.agentRequestModel.countDocuments({ status: "pending" })
      const reviewingRequests = await this.agentRequestModel.countDocuments({ status: "reviewing" })
      const approvedRequests = await this.agentRequestModel.countDocuments({ status: "approved" })
      const inDevelopmentRequests = await this.agentRequestModel.countDocuments({ status: "in-development" })
      const completedRequests = await this.agentRequestModel.countDocuments({ status: "completed" })
      const rejectedRequests = await this.agentRequestModel.countDocuments({ status: "rejected" })

      const basicComplexity = await this.agentRequestModel.countDocuments({ complexity: "basic" })
      const intermediateComplexity = await this.agentRequestModel.countDocuments({ complexity: "intermediate" })
      const advancedComplexity = await this.agentRequestModel.countDocuments({ complexity: "advanced" })

      return {
        totalRequests,
        statusDistribution: {
          pending: pendingRequests,
          reviewing: reviewingRequests,
          approved: approvedRequests,
          inDevelopment: inDevelopmentRequests,
          completed: completedRequests,
          rejected: rejectedRequests,
        },
        complexityDistribution: {
          basic: basicComplexity,
          intermediate: intermediateComplexity,
          advanced: advancedComplexity,
        },
      }
    } catch (error) {
      console.error("❌ Error fetching agent request stats:", error)
      throw new BadRequestException("Failed to fetch statistics")
    }
  }
}
