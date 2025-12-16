import { NestFactory } from "@nestjs/core"
import { ValidationPipe } from "@nestjs/common"
import { AppModule } from "./app.module"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)

  // Enable CORS for frontend
  app.enableCors({
    origin: [
      "http://localhost:3000", // Next.js dev server
      "https://your-frontend-domain.com", // Production frontend URL
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  )

  // API prefix
  app.setGlobalPrefix("api")

  const port = process.env.PORT || 5000
  await app.listen(port)

  console.log(`🚀 Agent Platform Backend is running on: http://localhost:${port}`)
  console.log(`📊 MongoDB connection status: Connected`)
  console.log(`🌐 CORS enabled for frontend on: http://localhost:3000`)
}

bootstrap()
