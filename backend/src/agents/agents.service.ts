import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common"
import type { Model } from "mongoose"
import type { Agent, AgentDocument } from "./agents.schema"
import { CreateAgentDto, UpdateAgentDto, AgentQueryDto } from "./agents.dto"

import { InjectModel } from "@nestjs/mongoose"

@Injectable()
export class AgentsService {
  constructor(
    @InjectModel('Agent') private readonly agentModel: Model<AgentDocument>
  ) {}

  async create(createAgentDto: CreateAgentDto): Promise<Agent> {
    try {
      // Check if agent with same name already exists
      const existingAgent = await this.agentModel.findOne({
        name: { $regex: new RegExp(`^${createAgentDto.name}$`, "i") },
      })

      if (existingAgent) {
        throw new BadRequestException("An agent with this name already exists")
      }

      const createdAgent = new this.agentModel({
        ...createAgentDto,
        createdAt: new Date(),
        lastUpdated: new Date(),
      })

      const savedAgent = await createdAgent.save()
      console.log(`✅ New agent created: ${savedAgent.name} (ID: ${savedAgent._id})`)

      return savedAgent
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error
      }
      console.error("❌ Error creating agent:", error)
      throw new BadRequestException("Failed to create agent")
    }
  }

  async findAll(query: AgentQueryDto): Promise<{ agents: Agent[]; total: number; page: number; totalPages: number }> {
    try {
      const { search, status, page = 1, limit = 10 } = query
      const skip = (page - 1) * limit

      // Build filter object
      const filter: any = {}

      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: "i" } },
          { purpose: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
          { functions: { $in: [new RegExp(search, "i")] } },
        ]
      }

      if (status) {
        filter.status = status
      }

      // Get total count for pagination
      const total = await this.agentModel.countDocuments(filter)

      // Get agents with pagination
      const agents = await this.agentModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).exec()

      const totalPages = Math.ceil(total / limit)

      console.log(`📊 Retrieved ${agents.length} agents (Page ${page}/${totalPages})`)

      return {
        agents,
        total,
        page,
        totalPages,
      }
    } catch (error) {
      console.error("❌ Error fetching agents:", error)
      throw new BadRequestException("Failed to fetch agents")
    }
  }

  async findOne(id: string): Promise<Agent> {
    try {
      const agent = await this.agentModel.findById(id).exec()

      if (!agent) {
        throw new NotFoundException(`Agent with ID ${id} not found`)
      }

      console.log(`🔍 Retrieved agent: ${agent.name}`)
      return agent
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error fetching agent:", error)
      throw new BadRequestException("Failed to fetch agent")
    }
  }

  async update(id: string, updateAgentDto: UpdateAgentDto): Promise<Agent> {
    try {
      // Check if agent exists
      const existingAgent = await this.agentModel.findById(id)
      if (!existingAgent) {
        throw new NotFoundException(`Agent with ID ${id} not found`)
      }

      // Check for name conflicts if name is being updated
      if (updateAgentDto.name && updateAgentDto.name !== existingAgent.name) {
        const nameConflict = await this.agentModel.findOne({
          name: { $regex: new RegExp(`^${updateAgentDto.name}$`, "i") },
          _id: { $ne: id },
        })

        if (nameConflict) {
          throw new BadRequestException("An agent with this name already exists")
        }
      }

      const updatedAgent = await this.agentModel
        .findByIdAndUpdate(id, { ...updateAgentDto, lastUpdated: new Date() }, { new: true, runValidators: true })
        .exec()

      console.log(`✏️  Agent updated: ${updatedAgent.name}`)
      return updatedAgent
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof BadRequestException) {
        throw error
      }
      console.error("❌ Error updating agent:", error)
      throw new BadRequestException("Failed to update agent")
    }
  }

  async toggleStatus(id: string): Promise<Agent> {
    try {
      const agent = await this.agentModel.findById(id)
      if (!agent) {
        throw new NotFoundException(`Agent with ID ${id} not found`)
      }

      const newStatus = agent.status === "active" ? "inactive" : "active"
      const updatedAgent = await this.agentModel
        .findByIdAndUpdate(id, { status: newStatus, lastUpdated: new Date() }, { new: true })
        .exec()

      console.log(`🔄 Agent status toggled: ${updatedAgent.name} is now ${newStatus}`)
      return updatedAgent
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error toggling agent status:", error)
      throw new BadRequestException("Failed to toggle agent status")
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    try {
      const deletedAgent = await this.agentModel.findByIdAndDelete(id).exec()

      if (!deletedAgent) {
        throw new NotFoundException(`Agent with ID ${id} not found`)
      }

      console.log(`🗑️  Agent deleted: ${deletedAgent.name}`)
      return { message: `Agent "${deletedAgent.name}" has been successfully deleted` }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error deleting agent:", error)
      throw new BadRequestException("Failed to delete agent")
    }
  }

  async getStats(): Promise<any> {
    try {
      const totalAgents = await this.agentModel.countDocuments()
      const activeAgents = await this.agentModel.countDocuments({ status: "active" })
      const inactiveAgents = await this.agentModel.countDocuments({ status: "inactive" })
      const pendingAgents = await this.agentModel.countDocuments({ status: "pending" })

      // Get most used functions
      const functionStats = await this.agentModel.aggregate([
        { $unwind: "$functions" },
        { $group: { _id: "$functions", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ])

      // Recent agents
      const recentAgents = await this.agentModel
        .find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("name purpose status createdAt")
        .exec()

      return {
        totalAgents,
        activeAgents,
        inactiveAgents,
        pendingAgents,
        functionStats,
        recentAgents,
      }
    } catch (error) {
      console.error("❌ Error fetching stats:", error)
      throw new BadRequestException("Failed to fetch statistics")
    }
  }
}
