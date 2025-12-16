import { Module } from "@nestjs/common"
import { EmailService } from "./email.service"

@Module({
  providers: [EmailService],
  exports: [EmailService],
})
export class EmailModule {
  constructor() {
    console.log("📧 EmailModule initialized")
  }
}
