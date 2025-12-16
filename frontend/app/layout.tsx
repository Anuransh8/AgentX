import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { AgentProvider } from "@/lib/agent-context"
import { AuthProvider } from "@/lib/auth-context"
import Navigation from "@/components/navigation"
import Chatbot from "@/components/chatbot"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AI Agent Platform - Create & Manage Intelligent Agents",
  description: "Professional platform for creating, configuring, and managing AI agents with advanced functionalities.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <AgentProvider>
            <Navigation />
            <main className="min-h-screen">{children}</main>
            <Chatbot />
          </AgentProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
