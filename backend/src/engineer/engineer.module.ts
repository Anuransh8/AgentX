import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { EngineerController } from "./engineer.controller"
import { EngineerService } from "./engineer.service"
import { EngineerRequest, EngineerRequestSchema } from "./engineer.schema"
import { EmailModule } from "../email/email.module"

@Module({
  imports: [MongooseModule.forFeature([{ name: EngineerRequest.name, schema: EngineerRequestSchema }]), EmailModule],
  controllers: [EngineerController],
  providers: [EngineerService],
  exports: [EngineerService],
})
export class EngineerModule {
  constructor() {
    console.log("🔧 EngineerModule initialized with email integration")
  }
}
