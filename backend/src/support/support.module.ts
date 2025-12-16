import { Module } from "@nestjs/common"
import { MongooseModule } from "@nestjs/mongoose"
import { SupportController } from "./support.controller"
import { SupportService } from "./support.service"
import { SupportTicket, SupportTicketSchema } from "./support.schema"
import { EmailModule } from "../email/email.module"

@Module({
  imports: [MongooseModule.forFeature([{ name: SupportTicket.name, schema: SupportTicketSchema }]), EmailModule],
  controllers: [SupportController],
  providers: [SupportService],
  exports: [SupportService],
})
export class SupportModule {
  constructor() {
    console.log("🎫 SupportModule initialized with email integration")
  }
}
