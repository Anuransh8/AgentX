"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MessageSquare, FileText, Video, Send, CheckCircle, Clock, AlertCircle, Loader2 } from "lucide-react"
import Link from "next/link"
import Footer from "@/components/footer"
import ProtectedRoute from "@/components/protected-route"
import { useAuth } from "@/lib/auth-context"
import { api } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function ServicesPage() {
  const { toast } = useToast()
  const { state: authState } = useAuth()
  const [isLoading, setIsLoading] = useState(false)

  const [newAgentForm, setNewAgentForm] = useState({
    name: "",
    purpose: "",
    requirements: "",
    complexity: "basic",
  })

  const [discussionMessage, setDiscussionMessage] = useState("")
  const [discussions, setDiscussions] = useState<any[]>([])

  // Fetch discussions when component mounts
  useEffect(() => {
    if (authState.isAuthenticated) {
      fetchDiscussions()
    }
  }, [authState.isAuthenticated])

  const fetchDiscussions = async () => {
    try {
      const response = await api.getDiscussions({ limit: 5 })
      if (response.success) {
        setDiscussions(response.data)
      }
    } catch (error) {
      console.error("Failed to fetch discussions:", error)
    }
  }

  const handleNewAgentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setIsLoading(true)
      const response = await api.createAgentRequest({
        ...newAgentForm,
        userEmail: authState.user?.email || "",
        userName: `${authState.user?.firstName} ${authState.user?.lastName}` || "",
      })

      if (response.success) {
        toast({
          title: "Success",
          description: `${response.message}. Request ID: ${response.data.requestId}`,
        })

        // Reset form
        setNewAgentForm({ name: "", purpose: "", requirements: "", complexity: "basic" })
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to submit agent request",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDiscussionSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!discussionMessage.trim()) return

    try {
      setIsLoading(true)
      const response = await api.createDiscussion({
        title: discussionMessage.substring(0, 50) + (discussionMessage.length > 50 ? "..." : ""),
        message: discussionMessage,
        userEmail: authState.user?.email || "",
        userName: `${authState.user?.firstName} ${authState.user?.lastName}` || "",
        tags: ["general"],
      })

      if (response.success) {
        toast({
          title: "Success",
          description: "Discussion created successfully",
        })

        setDiscussionMessage("")
        // Refresh discussions
        fetchDiscussions()
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create discussion",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      case "resolved":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      default:
        return <Clock className="h-4 w-4 text-yellow-500" />
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <Link href="/">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Services</h1>
            <p className="text-lg text-gray-600">Explore our services and get help with your AI agent needs</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* New Agent Making Process */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Request New Agent
                </CardTitle>
                <CardDescription>Tell us about the agent you need and we'll help you create it</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleNewAgentSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Agent Name</label>
                    <Input
                      value={newAgentForm.name}
                      onChange={(e) => setNewAgentForm({ ...newAgentForm, name: e.target.value })}
                      placeholder="e.g., Customer Support Bot"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Purpose</label>
                    <Input
                      value={newAgentForm.purpose}
                      onChange={(e) => setNewAgentForm({ ...newAgentForm, purpose: e.target.value })}
                      placeholder="e.g., Handle customer inquiries and support tickets"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Requirements & Details</label>
                    <Textarea
                      value={newAgentForm.requirements}
                      onChange={(e) => setNewAgentForm({ ...newAgentForm, requirements: e.target.value })}
                      placeholder="Describe what the agent should do, any specific features needed, integrations, etc."
                      rows={4}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Complexity Level</label>
                    <select
                      value={newAgentForm.complexity}
                      onChange={(e) => setNewAgentForm({ ...newAgentForm, complexity: e.target.value })}
                      className="w-full p-2 border border-gray-300 rounded-md"
                    >
                      <option value="basic">Basic - Simple automation</option>
                      <option value="intermediate">Intermediate - Multiple features</option>
                      <option value="advanced">Advanced - Complex integrations</option>
                    </select>
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting Request...
                      </>
                    ) : (
                      "Submit Request"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Problem Discussion Panel */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Discussion Panel
                </CardTitle>
                <CardDescription>Get help with existing agents or ask questions</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Existing Discussions */}
                <div className="space-y-3 mb-6">
                  <h4 className="font-medium">Recent Discussions</h4>
                  {discussions.length === 0 ? (
                    <p className="text-gray-500 text-sm">No discussions yet. Start the first one!</p>
                  ) : (
                    discussions.map((discussion: any) => (
                      <div key={discussion._id} className="p-3 border rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <h5 className="font-medium text-sm">{discussion.title}</h5>
                          <Badge variant={discussion.status === "open" ? "destructive" : "default"}>
                            {getStatusIcon(discussion.status)}
                            {discussion.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>{discussion.messageCount} messages</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {new Date(discussion.lastUpdated).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* New Discussion */}
                <form onSubmit={handleDiscussionSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Start New Discussion</label>
                    <Textarea
                      value={discussionMessage}
                      onChange={(e) => setDiscussionMessage(e.target.value)}
                      placeholder="Describe your issue or question..."
                      rows={3}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Creating Discussion...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Post Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Agent Creation Guide */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Video className="h-5 w-5" />
                Agent Creation Guide
              </CardTitle>
              <CardDescription>Step-by-step instructions for creating your perfect AI agent</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-4">Getting Started</h3>
                  <div className="space-y-4">
                    {[
                      "Define your agent's primary purpose",
                      "Choose the right capabilities and features",
                      "Configure integration settings",
                      "Test your agent in sandbox mode",
                      "Deploy and monitor performance",
                    ].map((step, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium flex-shrink-0">
                          {index + 1}
                        </div>
                        <span className="text-gray-700">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-100 rounded-lg p-6 flex items-center justify-center">
                  <div className="text-center">
                    <Video className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-4">Interactive Tutorial Video</p>
                    <Button>Watch Tutorial</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Footer isHomepage={false} />
      </div>
    </ProtectedRoute>
  )
}
