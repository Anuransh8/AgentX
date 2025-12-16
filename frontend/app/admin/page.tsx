"use client"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { CheckCircle, XCircle, Clock, Search, Filter, Eye, Loader2, FileText } from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import { api } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import ProtectedRoute from "@/components/protected-route"

export default function AdminPage() {
  const { toast } = useToast()
  const { state: authState } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [activeTab, setActiveTab] = useState("agent-requests")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterBy, setFilterBy] = useState("all")

  const [agentRequests, setAgentRequests] = useState([])
  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    totalPages: 0,
    limit: 10,
  })

  // Fetch agent requests when component mounts or filters change
  useEffect(() => {
    if (authState.isAuthenticated) {
      fetchAgentRequests()
    }
  }, [authState.isAuthenticated, searchTerm, filterBy, pagination.page])

  const fetchAgentRequests = async () => {
    try {
      setIsLoading(true)
      const response = await api.getAgentRequests({
        search: searchTerm || undefined,
        status: filterBy === "all" ? undefined : filterBy,
        page: pagination.page,
        limit: pagination.limit,
      })

      if (response.success) {
        setAgentRequests(response.data)
        setPagination(response.pagination || pagination)
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch agent requests",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleAcceptRequest = async (requestId: string, requestData: any) => {
    try {
      setIsLoading(true)

      // Update request status to approved
      const response = await api.updateAgentRequestStatus(requestId, "approved")

      if (response.success) {
        toast({
          title: "Success",
          description: "Agent request approved and user has been notified via email",
        })

        // Refresh the list
        fetchAgentRequests()
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to approve agent request",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRejectRequest = async (requestId: string) => {
    if (!confirm("Are you sure you want to reject this agent request?")) {
      return
    }

    try {
      setIsLoading(true)

      const response = await api.updateAgentRequestStatus(requestId, "rejected")

      if (response.success) {
        toast({
          title: "Success",
          description: "Agent request rejected",
        })

        // Refresh the list
        fetchAgentRequests()
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to reject agent request",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "secondary"
      case "reviewing":
        return "default"
      case "approved":
        return "default"
      case "in-development":
        return "default"
      case "completed":
        return "default"
      case "rejected":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case "basic":
        return "bg-green-100 text-green-800"
      case "intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
            <p className="text-lg text-gray-600">Manage agent requests and platform operations</p>
          </div>

          {/* Stats Cards */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FileText className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Requests</p>
                    <p className="text-2xl font-bold text-gray-900">{pagination.total}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <Clock className="h-6 w-6 text-yellow-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Pending</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {agentRequests.filter((req: any) => req.status === "pending").length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Approved</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {agentRequests.filter((req: any) => req.status === "approved").length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <XCircle className="h-6 w-6 text-red-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Rejected</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {agentRequests.filter((req: any) => req.status === "rejected").length}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search agent requests..."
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
                    <option value="pending">Pending</option>
                    <option value="reviewing">Reviewing</option>
                    <option value="approved">Approved</option>
                    <option value="in-development">In Development</option>
                    <option value="completed">Completed</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Agent Requests List */}
          <Card>
            <CardHeader>
              <CardTitle>Agent Requests</CardTitle>
              <CardDescription>Review and manage incoming agent requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {isLoading ? (
                  <div className="text-center py-8">
                    <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                    <p className="text-gray-500">Loading agent requests...</p>
                  </div>
                ) : agentRequests.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No agent requests found</p>
                  </div>
                ) : (
                  agentRequests.map((request: any) => (
                    <div key={request._id} className="border rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-lg font-semibold">{request.name}</h3>
                            <Badge variant={getStatusColor(request.status)}>{request.status}</Badge>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${getComplexityColor(request.complexity)}`}
                            >
                              {request.complexity}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-2">{request.purpose}</p>
                          <div className="text-sm text-gray-500 mb-3">
                            <span className="font-medium">Request ID:</span> {request.requestId} |{" "}
                            <span className="font-medium">Created:</span>{" "}
                            {new Date(request.createdAt).toLocaleDateString()}
                            {request.userEmail && (
                              <>
                                {" | "}
                                <span className="font-medium">User:</span> {request.userEmail}
                              </>
                            )}
                          </div>
                          <div className="bg-gray-50 p-3 rounded-lg">
                            <h4 className="font-medium text-sm mb-1">Requirements:</h4>
                            <p className="text-sm text-gray-700">{request.requirements}</p>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      {request.status === "pending" && (
                        <div className="flex items-center gap-3 pt-4 border-t">
                          <Button
                            onClick={() => handleAcceptRequest(request._id, request)}
                            className="bg-green-600 hover:bg-green-700"
                            disabled={isLoading}
                          >
                            {isLoading ? (
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                              <CheckCircle className="mr-2 h-4 w-4" />
                            )}
                            Accept & Notify User
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => handleRejectRequest(request._id)}
                            className="border-red-300 text-red-600 hover:bg-red-50"
                            disabled={isLoading}
                          >
                            <XCircle className="mr-2 h-4 w-4" />
                            Reject
                          </Button>
                          <Button variant="outline" size="sm">
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </Button>
                        </div>
                      )}

                      {request.status === "approved" && (
                        <div className="flex items-center gap-3 pt-4 border-t">
                          <div className="flex items-center text-green-600">
                            <CheckCircle className="mr-2 h-4 w-4" />
                            <span className="text-sm font-medium">Approved - User notified via email</span>
                          </div>
                        </div>
                      )}

                      {request.status === "rejected" && (
                        <div className="flex items-center gap-3 pt-4 border-t">
                          <div className="flex items-center text-red-600">
                            <XCircle className="mr-2 h-4 w-4" />
                            <span className="text-sm font-medium">Request rejected</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              {/* Pagination */}
              {pagination.totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-6">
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
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedRoute>
  )
}
