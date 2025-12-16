"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Plus,
  Settings,
  Search,
  Filter,
  Edit,
  Trash2,
  Play,
  Pause,
  MoreHorizontal,
  Wrench,
  Clock,
  CheckCircle,
  Loader2,
} from "lucide-react"
import { useAgent } from "@/lib/agent-context"
import { useAuth } from "@/lib/auth-context"
import Footer from "@/components/footer"
import ProtectedRoute from "@/components/protected-route"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { api } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function AccountPage() {
  const { state: agentState, dispatch } = useAgent()
  const { state: authState } = useAuth()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("new-agent")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterBy, setFilterBy] = useState("all")
  const [isLoading, setIsLoading] = useState(false)
  const [agents, setAgents] = useState<any[]>([])
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 0,
    limit: 10,
  })

  const [newAgentForm, setNewAgentForm] = useState({
    name: "",
    purpose: "",
    functions: [] as string[],
    description: "",
  })

  const [engineerRequest, setEngineerRequest] = useState({
    description: "",
    priority: "medium",
    attachments: "",
  })

  const [updateRequest, setUpdateRequest] = useState({
    agentName: "",
    currentStatus: "",
    changes: "",
    urgency: "medium",
  })

  const availableFunctions = [
    "Web Browsing",
    "Automation",
    "Chat Interface",
    "Analytics",
    "Email Processing",
    "Data Analysis",
    "API Integration",
    "File Management",
  ]

  // Fetch agents when component mounts or search/filter changes
  useEffect(() => {
    if (activeTab === "access-agents" && authState.isAuthenticated) {
      fetchAgents()
    }
  }, [activeTab, searchTerm, filterBy, pagination.page, authState.isAuthenticated])

  const fetchAgents = async () => {
    try {
      setIsLoading(true)
      const response = await api.getAgents({
        search: searchTerm || undefined,
        status: filterBy === "all" ? undefined : filterBy,
        page: pagination.page,
        limit: pagination.limit,
      })

      if (response.success) {
        setAgents(response.data as any[])
        setPagination(response.pagination || pagination)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch agents",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCreateAgent = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setIsLoading(true)
      const response = await api.createAgent(newAgentForm)

      if (response.success) {
        toast({
          title: "Success",
          description: response.message,
        })

        // Add to context for notifications
        dispatch({
          type: "ADD_AGENT",
          payload: {
            ...(response.data as object),
            id: (response.data as any)._id,
          },
        })

        dispatch({
          type: "ADD_NOTIFICATION",
          payload: {
            id: Date.now().toString(),
            type: "success",
            title: "Agent Created",
            message: `${newAgentForm.name} has been successfully created!`,
            timestamp: new Date(),
            read: false,
          },
        })

        // Reset form
        setNewAgentForm({ name: "", purpose: "", functions: [], description: "" })

        // Refresh agents list if on that tab
        if (activeTab === "access-agents") {
          fetchAgents()
        }
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create agent",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleToggleAgentStatus = async (agentId: string, currentStatus: string) => {
    try {
      const response = await api.toggleAgentStatus(agentId)

      if (response.success) {
        toast({
          title: "Success",
          description: response.message,
        })

        // Refresh agents list
        fetchAgents()
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to toggle agent status",
        variant: "destructive",
      })
    }
  }

  const handleDeleteAgent = async (agentId: string, agentName: string) => {
    if (!confirm(`Are you sure you want to delete "${agentName}"?`)) {
      return
    }

    try {
      const response = await api.deleteAgent(agentId)

      if (response.success) {
        toast({
          title: "Success",
          description: response.message,
        })

        // Refresh agents list
        fetchAgents()
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete agent",
        variant: "destructive",
      })
    }
  }

  const handleEngineerRequest = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setIsLoading(true)
      const response = await api.createEngineerRequest({
        description: engineerRequest.description,
        priority: engineerRequest.priority,
        attachments: engineerRequest.attachments ? [engineerRequest.attachments] : [],
      })

      if (response.success) {
        toast({
          title: "Success",
          description: `${response.message}. Tracking ID: ${(response.data as { trackingId: string }).trackingId}`,
        })

        dispatch({
          type: "ADD_NOTIFICATION",
          payload: {
            id: Date.now().toString(),
            type: "info",
            title: "Engineer Request Submitted",
            message: `Your request has been submitted. Tracking ID: ${(response.data as { trackingId: string }).trackingId}`,
            timestamp: new Date(),
            read: false,
          },
        })

        setEngineerRequest({ description: "", priority: "medium", attachments: "" })
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to submit engineer request",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateRequest = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      setIsLoading(true)
      const response = await api.createAgentUpdate(updateRequest)

      if (response.success) {
        toast({
          title: "Success",
          description: `${response.message}. Request ID: ${(response.data as { requestId: string }).requestId}`,
        })

        dispatch({
          type: "ADD_NOTIFICATION",
          payload: {
            id: Date.now().toString(),
            type: "info",
            title: "Update Request Submitted",
            message: `Update request for ${updateRequest.agentName} has been submitted`,
            timestamp: new Date(),
            read: false,
          },
        })

        setUpdateRequest({ agentName: "", currentStatus: "", changes: "", urgency: "medium" })
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to submit update request",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const toggleFunction = (func: string) => {
    setNewAgentForm((prev) => ({
      ...prev,
      functions: prev.functions.includes(func) ? prev.functions.filter((f) => f !== func) : [...prev.functions, func],
    }))
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {authState.user?.firstName}!</h1>
            <p className="text-lg text-gray-600">Manage your AI agents and account settings</p>
          </div>

          {/* Tabs */}
          <div className="mb-8">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8">
                {[
                  { id: "new-agent", label: "New Agent", icon: Plus },
                  { id: "access-agents", label: "My Agents", icon: Settings },
                  { id: "engineer-setup", label: "Engineer Setup", icon: Wrench },
                  { id: "updates", label: "Updates", icon: Clock },
                ].map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                        activeTab === tab.id
                          ? "border-blue-500 text-blue-600"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  )
                })}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "new-agent" && (
            <Card>
              <CardHeader>
                <CardTitle>Create New Agent</CardTitle>
                <CardDescription>Define your agent's capabilities and behavior</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleCreateAgent} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Agent Name</label>
                      <Input
                        value={newAgentForm.name}
                        onChange={(e) => setNewAgentForm({ ...newAgentForm, name: e.target.value })}
                        placeholder="e.g., Customer Support Assistant"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Primary Purpose</label>
                      <Input
                        value={newAgentForm.purpose}
                        onChange={(e) => setNewAgentForm({ ...newAgentForm, purpose: e.target.value })}
                        placeholder="e.g., Handle customer inquiries"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Functions</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {availableFunctions.map((func) => (
                        <button
                          key={func}
                          type="button"
                          onClick={() => toggleFunction(func)}
                          className={`p-2 text-sm border rounded-lg transition-colors ${
                            newAgentForm.functions.includes(func)
                              ? "bg-blue-100 border-blue-300 text-blue-700"
                              : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          {func}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">How it will work</label>
                    <Textarea
                      value={newAgentForm.description}
                      onChange={(e) => setNewAgentForm({ ...newAgentForm, description: e.target.value })}
                      placeholder="Describe how your agent should behave and what workflows it should follow..."
                      rows={4}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Creating Agent...
                      </>
                    ) : (
                      <>
                        <Plus className="mr-2 h-5 w-5" />
                        Create Agent
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {activeTab === "access-agents" && (
            <div className="space-y-6">
              {/* Search and Filter */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                          placeholder="Search agents..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-gray-400" />
                      <select
                        value={filterBy}
                        onChange={(e) => setFilterBy(e.target.value)}
                        className="border border-gray-300 rounded-md px-3 py-2"
                      >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="pending">Pending</option>
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Agents List */}
              <div className="grid gap-4">
                {isLoading ? (
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                      <p className="text-gray-500">Loading agents...</p>
                    </CardContent>
                  </Card>
                ) : agents.length === 0 ? (
                  <Card>
                    <CardContent className="pt-6 text-center">
                      <p className="text-gray-500">No agents found. Create your first agent to get started!</p>
                    </CardContent>
                  </Card>
                ) : (
                  agents.map((agent: any) => (
                    <Card key={agent._id}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-lg font-semibold">{agent.name}</h3>
                              <Badge variant={agent.status === "active" ? "default" : "secondary"}>
                                {agent.status}
                              </Badge>
                            </div>
                            <p className="text-gray-600 mb-3">{agent.purpose}</p>
                            <div className="flex flex-wrap gap-2 mb-3">
                              {agent.functions.map((func: string) => (
                                <Badge key={func} variant="outline" className="text-xs">
                                  {func}
                                </Badge>
                              ))}
                            </div>
                            <div className="text-sm text-gray-500">
                              Created: {new Date(agent.createdAt).toLocaleDateString()} | Last updated:{" "}
                              {new Date(agent.lastUpdated).toLocaleDateString()}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleToggleAgentStatus(agent._id, agent.status)}
                            >
                              {agent.status === "active" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                            </Button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent>
                                <DropdownMenuItem>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="text-red-600"
                                  onClick={() => handleDeleteAgent(agent._id, agent.name)}
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="flex justify-center gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setPagination((prev) => ({ ...prev, page: prev.page - 1 }))}
                    disabled={pagination.page <= 1}
                  >
                    Previous
                  </Button>
                  <span className="flex items-center px-4">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    onClick={() => setPagination((prev) => ({ ...prev, page: prev.page + 1 }))}
                    disabled={pagination.page >= pagination.totalPages}
                  >
                    Next
                  </Button>
                </div>
              )}
            </div>
          )}

          {activeTab === "engineer-setup" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="h-5 w-5" />
                  Advanced Setup by Engineer
                </CardTitle>
                <CardDescription>
                  Need complex functionality or integration? Submit a request to our engineering team.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-blue-900">Professional Engineering Support</h4>
                      <p className="text-blue-700 text-sm mt-1">
                        Our expert engineers can help with complex integrations, custom workflows, and advanced AI
                        capabilities that go beyond our standard tools.
                      </p>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleEngineerRequest} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Description of Needs</label>
                    <Textarea
                      value={engineerRequest.description}
                      onChange={(e) => setEngineerRequest({ ...engineerRequest, description: e.target.value })}
                      placeholder="Describe your complex requirements, integrations needed, or specific functionality..."
                      rows={5}
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Priority Level</label>
                      <select
                        value={engineerRequest.priority}
                        onChange={(e) => setEngineerRequest({ ...engineerRequest, priority: e.target.value })}
                        className="w-full p-2 border border-gray-300 rounded-md"
                      >
                        <option value="low">Low - Can wait 1-2 weeks</option>
                        <option value="medium">Medium - Needed within a week</option>
                        <option value="high">High - Urgent, needed ASAP</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Attachments (Optional)</label>
                      <Input
                        value={engineerRequest.attachments}
                        onChange={(e) => setEngineerRequest({ ...engineerRequest, attachments: e.target.value })}
                        placeholder="File URLs or descriptions"
                      />
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Submitting Request...
                      </>
                    ) : (
                      <>
                        <Wrench className="mr-2 h-5 w-5" />
                        Request Engineer Setup
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}

          {activeTab === "updates" && (
            <Card>
              <CardHeader>
                <CardTitle>Request Agent Update</CardTitle>
                <CardDescription>Submit a request to update or modify an existing agent</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateRequest} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Agent Name</label>
                      <Input
                        value={updateRequest.agentName}
                        onChange={(e) => setUpdateRequest({ ...updateRequest, agentName: e.target.value })}
                        placeholder="Enter agent name"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Current Status</label>
                      <Input
                        value={updateRequest.currentStatus}
                        onChange={(e) => setUpdateRequest({ ...updateRequest, currentStatus: e.target.value })}
                        placeholder="Describe current behavior/issues"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">What needs to change?</label>
                    <Textarea
                      value={updateRequest.changes}
                      onChange={(e) => setUpdateRequest({ ...updateRequest, changes: e.target.value })}
                      placeholder="Describe the changes or improvements needed..."
                      rows={4}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Urgency</label>
                    <select
                      value={updateRequest.urgency}
                      onChange={(e) => setUpdateRequest({ ...updateRequest, urgency: e.target.value })}
                      className="w-full p-2 border border-gray-300 rounded-md"
                    >
                      <option value="low">Low - Minor improvement</option>
                      <option value="medium">Medium - Important update</option>
                      <option value="high">High - Critical fix needed</option>
                    </select>
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Submitting Request...
                      </>
                    ) : (
                      "Submit Update Request"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>

        <Footer isHomepage={false} />
      </div>
    </ProtectedRoute>
  )
}
