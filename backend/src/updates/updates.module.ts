import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { UpdatesController } from "./updates.controller"
import { UpdatesService } from "./updates.service"
import { AgentUpdate, AgentUpdateSchema } from "./updates.schema"
import { EmailModule } from "../email/email.module"

@Module({
  imports: [MongooseModule.forFeature([{ name: AgentUpdate.name, schema: AgentUpdateSchema }]), EmailModule],
  controllers: [UpdatesController],
  providers: [UpdatesService],
  exports: [UpdatesService],
})
export class UpdatesModule {
  constructor() {
    console.log("🔄 UpdatesModule initialized with email integration")
  }
}
