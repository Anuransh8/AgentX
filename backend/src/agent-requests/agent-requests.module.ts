import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { AgentRequestsController } from "./agent-requests.controller"
import { AgentRequestsService } from "./agent-requests.service"
import { AgentRequest, AgentRequestSchema } from "./agent-requests.schema"
import { EmailModule } from "../email/email.module"

@Module({
  imports: [MongooseModule.forFeature([{ name: AgentRequest.name, schema: AgentRequestSchema }]), EmailModule],
  controllers: [AgentRequestsController],
  providers: [AgentRequestsService],
  exports: [AgentRequestsService],
})
export class AgentRequestsModule {
  constructor() {
    console.log("📝 AgentRequestsModule initialized")
  }
}
