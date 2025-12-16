"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: "Hi! I'm here to help you get started with creating AI agents. What would you like to know?",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")

  const quickActions = [
    "How do I create my first agent?",
    "What features are available?",
    "How much does it cost?",
    "Can I get help from engineers?",
  ]

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputMessage,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputMessage("")

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputMessage)
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: botResponse,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, botMessage])
    }, 1000)
  }

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase()

    if (input.includes("create") || input.includes("first agent")) {
      return 'To create your first agent, go to "My Account" and click on the "New Agent" tab. You\'ll need to specify the agent\'s name, purpose, and select the functions you want it to have.'
    } else if (input.includes("features") || input.includes("capabilities")) {
      return "Our agents can handle web browsing, automation, chat interfaces, analytics, email processing, data analysis, API integrations, and file management. You can mix and match these features!"
    } else if (input.includes("cost") || input.includes("price")) {
      return "We offer flexible pricing plans. Basic agent creation is free to start with. For complex integrations and professional engineering support, we have premium plans available."
    } else if (input.includes("engineer") || input.includes("help")) {
      return 'Yes! If you need complex functionality or custom integrations, you can request help from our professional engineering team through the "Engineer Setup" section in your account.'
    } else if (input.includes("support") || input.includes("contact")) {
      return "You can reach our support team through the Support page, or use the discussion panel in Services to get help with specific issues."
    } else {
      return "I'd be happy to help! You can ask me about creating agents, available features, pricing, or getting engineering support. What specific question do you have?"
    }
  }

  const handleQuickAction = (action: string) => {
    setInputMessage(action)
    handleSendMessage({ preventDefault: () => {} } as React.FormEvent)
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 rounded-full w-14 h-14 shadow-lg z-50"
        size="lg"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    )
  }

  return (
    <Card className="fixed bottom-6 right-6 w-80 h-96 shadow-xl z-50 flex flex-col max-w-[calc(100vw-3rem)] max-h-[calc(100vh-3rem)]">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg flex items-center gap-2">
          <Bot className="h-5 w-5 text-blue-600" />
          AI Assistant
        </CardTitle>
        <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-4">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2 max-h-64">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[85%] p-2 rounded-lg break-words ${
                  message.type === "user" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-900"
                }`}
              >
                <div className="flex items-start gap-2">
                  {message.type === "bot" && <Bot className="h-3 w-3 mt-1 flex-shrink-0" />}
                  {message.type === "user" && <User className="h-3 w-3 mt-1 flex-shrink-0" />}
                  <p className="text-xs leading-relaxed">{message.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        {messages.length === 1 && (
          <div className="mb-3 max-h-32 overflow-y-auto">
            <p className="text-xs text-gray-500 mb-2">Quick questions:</p>
            <div className="space-y-1">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickAction(action)}
                  className="block w-full text-left text-xs p-2 bg-gray-50 hover:bg-gray-100 rounded transition-colors break-words"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask me anything..."
            className="flex-1"
          />
          <Button type="submit" size="sm">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
