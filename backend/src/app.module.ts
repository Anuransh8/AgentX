import { Module } from "@nestjs/common"
import { ConfigModule } from "@nestjs/config"
import { MongooseModule } from "@nestjs/mongoose"
import { AuthModule } from "./auth/auth.module"
import { AgentsModule } from "./agents/agents.module"
import { AgentRequestsModule } from "./agent-requests/agent-requests.module"
import { SupportModule } from "./support/support.module"
import { EngineerModule } from "./engineer/engineer.module"
import { UpdatesModule } from "./updates/updates.module"
import { DiscussionsModule } from "./discussions/discussions.module"
import { EmailModule } from "./email/email.module"

@Module({
  imports: [
    // Environment configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),

    // MongoDB connection
    MongooseModule.forRoot(process.env.MONGO_URI || "mongodb+srv://anuranshsrivastava84:Anuransh26@agentx.tgraks0.mongodb.net/?retryWrites=true&w=majority&appName=AgentX", {
      connectionFactory: (connection) => {
        console.log("✅ MongoDB connected successfully")
        console.log(`📍 Database: ${connection.name}`)
        return connection
      },
    }),

    // Feature modules
    AuthModule,
    AgentsModule,
    AgentRequestsModule,
    SupportModule,
    EngineerModule,
    UpdatesModule,
    DiscussionsModule,
    EmailModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {
  constructor() {
    console.log("🏗️  AppModule initialized")
    console.log("📦 Modules loaded: Auth, Agents, AgentRequests, Support, Engineer, Updates, Discussions, Email")
  }
}
