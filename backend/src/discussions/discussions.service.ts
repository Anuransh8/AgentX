import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import type { Model } from "mongoose"
import { Discussion, type DiscussionDocument } from "./discussions.schema"
import { CreateDiscussionDto, UpdateDiscussionDto, AddMessageDto, DiscussionQueryDto } from "./discussions.dto"

@Injectable()
export class DiscussionsService {
  constructor(
    @InjectModel(Discussion.name) private readonly discussionModel: Model<DiscussionDocument>,
  ) {}

  async create(createDiscussionDto: CreateDiscussionDto): Promise<Discussion> {
    try {
      const createdDiscussion = new this.discussionModel({
        ...createDiscussionDto,
        createdAt: new Date(),
        lastUpdated: new Date(),
      })

      const savedDiscussion = await createdDiscussion.save()
      console.log(`💬 New discussion created: ${savedDiscussion.title} (ID: ${savedDiscussion._id})`)

      return savedDiscussion
    } catch (error) {
      console.error("❌ Error creating discussion:", error)
      throw new BadRequestException("Failed to create discussion")
    }
  }

  async findAll(
    query: DiscussionQueryDto,
  ): Promise<{ discussions: Discussion[]; total: number; page: number; totalPages: number }> {
    try {
      const { search, status, userEmail, page = 1, limit = 10 } = query
      const skip = (page - 1) * limit

      // Build filter object
      const filter: any = {}

      if (search) {
        filter.$or = [
          { title: { $regex: search, $options: "i" } },
          { message: { $regex: search, $options: "i" } },
          { userName: { $regex: search, $options: "i" } },
        ]
      }

      if (status) {
        filter.status = status
      }

      if (userEmail) {
        filter.userEmail = userEmail
      }

      // Get total count for pagination
      const total = await this.discussionModel.countDocuments(filter)

      // Get discussions with pagination
      const discussions = await this.discussionModel
        .find(filter)
        .sort({ lastUpdated: -1 })
        .skip(skip)
        .limit(limit)
        .exec()

      const totalPages = Math.ceil(total / limit)

      console.log(`📊 Retrieved ${discussions.length} discussions (Page ${page}/${totalPages})`)

      return {
        discussions,
        total,
        page,
        totalPages,
      }
    } catch (error) {
      console.error("❌ Error fetching discussions:", error)
      throw new BadRequestException("Failed to fetch discussions")
    }
  }

  async findOne(id: string): Promise<Discussion> {
    try {
      const discussion = await this.discussionModel.findById(id).exec()

      if (!discussion) {
        throw new NotFoundException(`Discussion with ID ${id} not found`)
      }

      console.log(`🔍 Retrieved discussion: ${discussion.title}`)
      return discussion
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error fetching discussion:", error)
      throw new BadRequestException("Failed to fetch discussion")
    }
  }

  async update(id: string, updateDiscussionDto: UpdateDiscussionDto): Promise<Discussion> {
    try {
      const updatedDiscussion = await this.discussionModel
        .findByIdAndUpdate(id, { ...updateDiscussionDto, lastUpdated: new Date() }, { new: true, runValidators: true })
        .exec()

      if (!updatedDiscussion) {
        throw new NotFoundException(`Discussion with ID ${id} not found`)
      }

      console.log(`✏️  Discussion updated: ${updatedDiscussion.title}`)
      return updatedDiscussion
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error updating discussion:", error)
      throw new BadRequestException("Failed to update discussion")
    }
  }

  async addMessage(id: string, addMessageDto: AddMessageDto): Promise<Discussion> {
    try {
      const discussion = await this.discussionModel.findById(id).exec()

      if (!discussion) {
        throw new NotFoundException(`Discussion with ID ${id} not found`)
      }

      // Increment message count and update last activity
      const updatedDiscussion = await this.discussionModel
        .findByIdAndUpdate(
          id,
          {
            $inc: { messageCount: 1 },
            lastUpdated: new Date(),
            status: "open", // Reopen if it was closed
          },
          { new: true },
        )
        .exec()

      console.log(`💬 Message added to discussion: ${updatedDiscussion.title}`)
      return updatedDiscussion
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error adding message to discussion:", error)
      throw new BadRequestException("Failed to add message to discussion")
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    try {
      const deletedDiscussion = await this.discussionModel.findByIdAndDelete(id).exec()

      if (!deletedDiscussion) {
        throw new NotFoundException(`Discussion with ID ${id} not found`)
      }

      console.log(`🗑️  Discussion deleted: ${deletedDiscussion.title}`)
      return { message: `Discussion "${deletedDiscussion.title}" has been successfully deleted` }
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error
      }
      console.error("❌ Error deleting discussion:", error)
      throw new BadRequestException("Failed to delete discussion")
    }
  }

  async getStats(): Promise<any> {
    try {
      const totalDiscussions = await this.discussionModel.countDocuments()
      const openDiscussions = await this.discussionModel.countDocuments({ status: "open" })
      const resolvedDiscussions = await this.discussionModel.countDocuments({ status: "resolved" })
      const closedDiscussions = await this.discussionModel.countDocuments({ status: "closed" })

      // Most active discussions
      const activeDiscussions = await this.discussionModel
        .find()
        .sort({ messageCount: -1, lastUpdated: -1 })
        .limit(5)
        .select("title messageCount lastUpdated status")
        .exec()

      // Tag statistics
      const tagStats = await this.discussionModel.aggregate([
        { $unwind: "$tags" },
        { $group: { _id: "$tags", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ])

      return {
        totalDiscussions,
        statusDistribution: {
          open: openDiscussions,
          resolved: resolvedDiscussions,
          closed: closedDiscussions,
        },
        activeDiscussions,
        popularTags: tagStats,
      }
    } catch (error) {
      console.error("❌ Error fetching discussion stats:", error)
      throw new BadRequestException("Failed to fetch statistics")
    }
  }
}
