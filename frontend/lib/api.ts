const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"

export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
  pagination?: {
    total: number
    page: number
    totalPages: number
    limit: number
  }
}

class ApiService {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem("token")
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`

    const config: RequestInit = {
      headers: {
        ...this.getAuthHeaders(),
        ...options.headers,
      },
      ...options,
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        // Handle authentication errors
        if (response.status === 401) {
          localStorage.removeItem("token")
          window.location.href = "/"
        }
        throw new Error(data.message || "An error occurred")
      }

      return data
    } catch (error) {
      console.error("API Error:", error)
      throw error
    }
  }

  // Auth API
  async signUp(userData: {
    firstName: string
    lastName: string
    email: string
    password: string
  }) {
    return this.request("/auth/signup", {
      method: "POST",
      body: JSON.stringify(userData),
    })
  }

  async signIn(credentials: { email: string; password: string }) {
    return this.request("/auth/signin", {
      method: "POST",
      body: JSON.stringify(credentials),
    })
  }

  async getProfile() {
    return this.request("/auth/profile")
  }

  async updateProfile(updates: { firstName?: string; lastName?: string }) {
    return this.request("/auth/profile", {
      method: "PATCH",
      body: JSON.stringify(updates),
    })
  }

  // Agents API (Account Page - Direct Creation)
  async createAgent(agentData: {
    name: string
    purpose: string
    functions: string[]
    description: string
  }) {
    return this.request("/agents", {
      method: "POST",
      body: JSON.stringify(agentData),
    })
  }

  async getAgents(params?: {
    search?: string
    status?: string
    page?: number
    limit?: number
  }) {
    const searchParams = new URLSearchParams()
    if (params?.search) searchParams.append("search", params.search)
    if (params?.status) searchParams.append("status", params.status)
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.limit) searchParams.append("limit", params.limit.toString())

    const query = searchParams.toString()
    return this.request(`/agents${query ? `?${query}` : ""}`)
  }

  async getAgent(id: string) {
    return this.request(`/agents/${id}`)
  }

  async updateAgent(id: string, updates: any) {
    return this.request(`/agents/${id}`, {
      method: "PATCH",
      body: JSON.stringify(updates),
    })
  }

  async toggleAgentStatus(id: string) {
    return this.request(`/agents/${id}/toggle-status`, {
      method: "PATCH",
    })
  }

  async deleteAgent(id: string) {
    return this.request(`/agents/${id}`, {
      method: "DELETE",
    })
  }

  async getAgentStats() {
    return this.request("/agents/stats")
  }

  // Agent Requests API (Services Page)
  async createAgentRequest(requestData: {
    name: string
    purpose: string
    requirements: string
    complexity: string
    userEmail?: string
    userName?: string
  }) {
    return this.request("/agent-requests", {
      method: "POST",
      body: JSON.stringify(requestData),
    })
  }

  async getAgentRequests(params?: {
    search?: string
    status?: string
    complexity?: string
    page?: number
    limit?: number
  }) {
    const searchParams = new URLSearchParams()
    if (params?.search) searchParams.append("search", params.search)
    if (params?.status) searchParams.append("status", params.status)
    if (params?.complexity) searchParams.append("complexity", params.complexity)
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.limit) searchParams.append("limit", params.limit.toString())

    const query = searchParams.toString()
    return this.request(`/agent-requests${query ? `?${query}` : ""}`)
  }

  async updateAgentRequestStatus(id: string, status: string) {
    return this.request(`/agent-requests/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    })
  }

  // Engineer Requests API (Account Page)
  async createEngineerRequest(requestData: {
    description: string
    priority: string
    attachments?: string[]
  }) {
    return this.request("/engineer", {
      method: "POST",
      body: JSON.stringify(requestData),
    })
  }

  async getEngineerRequests(params?: {
    search?: string
    status?: string
    priority?: string
    page?: number
    limit?: number
  }) {
    const searchParams = new URLSearchParams()
    if (params?.search) searchParams.append("search", params.search)
    if (params?.status) searchParams.append("status", params.status)
    if (params?.priority) searchParams.append("priority", params.priority)
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.limit) searchParams.append("limit", params.limit.toString())

    const query = searchParams.toString()
    return this.request(`/engineer${query ? `?${query}` : ""}`)
  }

  async getEngineerRequestByTracking(trackingId: string) {
    return this.request(`/engineer/tracking/${trackingId}`)
  }

  // Agent Updates API (Account Page)
  async createAgentUpdate(updateData: {
    agentName: string
    currentStatus: string
    changes: string
    urgency: string
  }) {
    return this.request("/updates", {
      method: "POST",
      body: JSON.stringify(updateData),
    })
  }

  async getAgentUpdates(params?: {
    search?: string
    agentName?: string
    status?: string
    urgency?: string
    page?: number
    limit?: number
  }) {
    const searchParams = new URLSearchParams()
    if (params?.search) searchParams.append("search", params.search)
    if (params?.agentName) searchParams.append("agentName", params.agentName)
    if (params?.status) searchParams.append("status", params.status)
    if (params?.urgency) searchParams.append("urgency", params.urgency)
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.limit) searchParams.append("limit", params.limit.toString())

    const query = searchParams.toString()
    return this.request(`/updates${query ? `?${query}` : ""}`)
  }

  // Discussions API (Services Page)
  async createDiscussion(discussionData: {
    title: string
    message: string
    userEmail?: string
    userName?: string
    tags?: string[]
  }) {
    return this.request("/discussions", {
      method: "POST",
      body: JSON.stringify(discussionData),
    })
  }

  async getDiscussions(params?: {
    search?: string
    status?: string
    userEmail?: string
    page?: number
    limit?: number
  }) {
    const searchParams = new URLSearchParams()
    if (params?.search) searchParams.append("search", params.search)
    if (params?.status) searchParams.append("status", params.status)
    if (params?.userEmail) searchParams.append("userEmail", params.userEmail)
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.limit) searchParams.append("limit", params.limit.toString())

    const query = searchParams.toString()
    return this.request(`/discussions${query ? `?${query}` : ""}`)
  }

  async addMessageToDiscussion(
    id: string,
    messageData: {
      message: string
      userName?: string
      userEmail?: string
    },
  ) {
    return this.request(`/discussions/${id}/messages`, {
      method: "POST",
      body: JSON.stringify(messageData),
    })
  }

  // Support API (Support Page)
  async createSupportTicket(ticketData: {
    name: string
    email: string
    subject: string
    message: string
    priority: string
  }) {
    return this.request("/support", {
      method: "POST",
      body: JSON.stringify(ticketData),
    })
  }

  async getSupportTickets(params?: {
    search?: string
    status?: string
    priority?: string
    page?: number
    limit?: number
  }) {
    const searchParams = new URLSearchParams()
    if (params?.search) searchParams.append("search", params.search)
    if (params?.status) searchParams.append("status", params.status)
    if (params?.priority) searchParams.append("priority", params.priority)
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.limit) searchParams.append("limit", params.limit.toString())

    const query = searchParams.toString()
    return this.request(`/support${query ? `?${query}` : ""}`)
  }
}

export const api = new ApiService()
