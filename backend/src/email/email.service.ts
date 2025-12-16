import { Injectable, BadRequestException } from "@nestjs/common"
import * as nodemailer from "nodemailer"

export interface EmailOptions {
  to: string
  subject: string
  html: string
  from?: string
}

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number.parseInt(process.env.SMTP_PORT) || 587,
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER, // Your email
        pass: process.env.SMTP_PASS, // Your email password or app password
      },
    })

    console.log("📧 Email service initialized with SMTP configuration")
  }

  async sendEmail(options: EmailOptions): Promise<boolean> {
    try {
      const mailOptions = {
        from: options.from || process.env.SMTP_FROM || process.env.SMTP_USER,
        to: options.to,
        subject: options.subject,
        html: options.html,
      }

      const result = await this.transporter.sendMail(mailOptions)
      console.log(`✅ Email sent successfully to ${options.to}:`, result.messageId)
      return true
    } catch (error) {
      console.error("❌ Error sending email:", error)
      throw new BadRequestException("Failed to send email")
    }
  }

  async sendWelcomeEmail(userData: any): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">Welcome to AI Agent Platform!</h1>
        </div>
        
        <div style="background-color: #ffffff; padding: 40px 20px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <h2 style="color: #333; margin-top: 0;">Hello ${userData.firstName}!</h2>
          
          <p style="color: #666; line-height: 1.6; font-size: 16px;">
            Thank you for joining AI Agent Platform! We're excited to help you create and manage intelligent AI agents.
          </p>
          
          <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #2563eb; margin-top: 0;">What you can do now:</h3>
            <ul style="color: #666; line-height: 1.8;">
              <li>Create your first AI agent in the Account section</li>
              <li>Request professional engineering support</li>
              <li>Join discussions and get help from our community</li>
              <li>Submit support tickets for any assistance</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL}/account" 
               style="background-color: #2563eb; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
              Get Started
            </a>
          </div>
          
          <p style="color: #666; font-size: 14px; margin-top: 30px;">
            If you have any questions, feel free to reach out to our support team at 
            <a href="mailto:support@aiagentplatform.com" style="color: #2563eb;">support@aiagentplatform.com</a>
          </p>
        </div>
        
        <div style="text-align: center; padding: 20px; color: #999; font-size: 12px;">
          <p>© 2025 AI Agent Platform. All rights reserved.</p>
        </div>
      </div>
    `

    return this.sendEmail({
      to: userData.email,
      subject: "Welcome to AI Agent Platform! 🚀",
      html,
    })
  }

  async sendPasswordResetEmail(userData: any, resetToken: string): Promise<boolean> {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #dc2626; padding: 30px 20px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">Password Reset Request</h1>
        </div>
        
        <div style="background-color: #ffffff; padding: 40px 20px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <h2 style="color: #333; margin-top: 0;">Hello ${userData.firstName}!</h2>
          
          <p style="color: #666; line-height: 1.6; font-size: 16px;">
            We received a request to reset your password for your AI Agent Platform account.
          </p>
          
          <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b;">
            <p style="margin: 0; color: #92400e;">
              <strong>Important:</strong> This link will expire in 10 minutes for security reasons.
            </p>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}" 
               style="background-color: #dc2626; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
              Reset Password
            </a>
          </div>
          
          <p style="color: #666; font-size: 14px;">
            If you didn't request this password reset, please ignore this email. Your password will remain unchanged.
          </p>
          
          <p style="color: #666; font-size: 14px;">
            If the button doesn't work, copy and paste this link into your browser:<br>
            <a href="${resetUrl}" style="color: #2563eb; word-break: break-all;">${resetUrl}</a>
          </p>
        </div>
        
        <div style="text-align: center; padding: 20px; color: #999; font-size: 12px;">
          <p>© 2025 AI Agent Platform. All rights reserved.</p>
        </div>
      </div>
    `

    return this.sendEmail({
      to: userData.email,
      subject: "Password Reset Request - AI Agent Platform",
      html,
    })
  }

  async sendAgentRequestAcceptedEmail(userData: any, agentData: any): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: linear-gradient(135deg, #10b981 0%, #059669 100%); padding: 30px 20px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">🎉 Agent Request Accepted!</h1>
        </div>
        
        <div style="background-color: #ffffff; padding: 40px 20px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <h2 style="color: #333; margin-top: 0;">Great news, ${userData.firstName}!</h2>
          
          <p style="color: #666; line-height: 1.6; font-size: 16px;">
            Your agent request has been accepted and is now being processed by our team.
          </p>
          
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #10b981;">
            <h3 style="color: #059669; margin-top: 0;">Agent Details:</h3>
            <p style="margin: 5px 0; color: #374151;"><strong>Name:</strong> ${agentData.name}</p>
            <p style="margin: 5px 0; color: #374151;"><strong>Request ID:</strong> ${agentData.requestId}</p>
            <p style="margin: 5px 0; color: #374151;"><strong>Purpose:</strong> ${agentData.purpose}</p>
            <p style="margin: 5px 0; color: #374151;"><strong>Complexity:</strong> ${agentData.complexity}</p>
            <p style="margin: 5px 0; color: #374151;"><strong>Status:</strong> <span style="color: #10b981; font-weight: bold;">Accepted</span></p>
          </div>
          
          <div style="background-color: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #2563eb; margin-top: 0;">What happens next?</h3>
            <ul style="color: #374151; line-height: 1.8; margin: 0; padding-left: 20px;">
              <li>Our engineering team will start working on your agent</li>
              <li>You'll receive updates via email as progress is made</li>
              <li>We'll notify you when your agent is ready for testing</li>
              <li>You can track progress in your account dashboard</li>
            </ul>
          </div>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${process.env.FRONTEND_URL}/account" 
               style="background-color: #2563eb; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
              View in Dashboard
            </a>
          </div>
          
          <p style="color: #666; font-size: 14px;">
            If you have any questions about your agent request, please don't hesitate to contact our support team.
          </p>
        </div>
        
        <div style="text-align: center; padding: 20px; color: #999; font-size: 12px;">
          <p>© 2025 AI Agent Platform. All rights reserved.</p>
        </div>
      </div>
    `

    return this.sendEmail({
      to: userData.email,
      subject: `🎉 Agent Request Accepted: ${agentData.name}`,
      html,
    })
  }

  async sendSupportTicketNotification(ticketData: any): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">New Support Ticket Received</h2>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #1e40af;">Ticket Details</h3>
          <p><strong>Name:</strong> ${ticketData.name}</p>
          <p><strong>Email:</strong> ${ticketData.email}</p>
          <p><strong>Subject:</strong> ${ticketData.subject}</p>
          <p><strong>Priority:</strong> <span style="color: ${this.getPriorityColor(ticketData.priority)};">${ticketData.priority.toUpperCase()}</span></p>
          <p><strong>Created:</strong> ${new Date(ticketData.createdAt).toLocaleString()}</p>
        </div>
        
        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h4 style="margin-top: 0;">Message:</h4>
          <p style="line-height: 1.6;">${ticketData.message}</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background-color: #fef3c7; border-radius: 8px;">
          <p style="margin: 0; color: #92400e;">
            <strong>Action Required:</strong> Please review and respond to this support ticket promptly.
          </p>
        </div>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        
        <p style="color: #6b7280; font-size: 14px;">
          This is an automated notification from the AI Agent Platform support system.
        </p>
      </div>
    `

    return this.sendEmail({
      to: process.env.SUPPORT_EMAIL || "support@aiagentplatform.com",
      subject: `New Support Ticket: ${ticketData.subject}`,
      html,
    })
  }

  async sendEngineerRequestNotification(requestData: any): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #7c3aed;">New Engineer Request</h2>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #5b21b6;">Request Details</h3>
          <p><strong>Tracking ID:</strong> ${requestData.trackingId}</p>
          <p><strong>Priority:</strong> <span style="color: ${this.getPriorityColor(requestData.priority)};">${requestData.priority.toUpperCase()}</span></p>
          <p><strong>Status:</strong> ${requestData.status}</p>
          <p><strong>Created:</strong> ${new Date(requestData.createdAt).toLocaleString()}</p>
        </div>
        
        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h4 style="margin-top: 0;">Description:</h4>
          <p style="line-height: 1.6;">${requestData.description}</p>
        </div>
        
        ${
          requestData.attachments && requestData.attachments.length > 0
            ? `
        <div style="margin-top: 20px; padding: 15px; background-color: #f0f9ff; border-radius: 8px;">
          <h4 style="margin-top: 0; color: #0369a1;">Attachments:</h4>
          <ul>
            ${requestData.attachments.map((attachment) => `<li>${attachment}</li>`).join("")}
          </ul>
        </div>
        `
            : ""
        }
        
        <div style="margin-top: 20px; padding: 15px; background-color: #fef3c7; border-radius: 8px;">
          <p style="margin: 0; color: #92400e;">
            <strong>Action Required:</strong> Please review and assign this engineer request.
          </p>
        </div>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        
        <p style="color: #6b7280; font-size: 14px;">
          This is an automated notification from the AI Agent Platform engineering system.
        </p>
      </div>
    `

    return this.sendEmail({
      to: process.env.ENGINEERING_EMAIL || "engineering@aiagentplatform.com",
      subject: `New Engineer Request: ${requestData.trackingId}`,
      html,
    })
  }

  async sendAgentUpdateNotification(updateData: any): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #059669;">Agent Update Request</h2>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #047857;">Update Details</h3>
          <p><strong>Request ID:</strong> ${updateData.requestId}</p>
          <p><strong>Agent Name:</strong> ${updateData.agentName}</p>
          <p><strong>Urgency:</strong> <span style="color: ${this.getPriorityColor(updateData.urgency)};">${updateData.urgency.toUpperCase()}</span></p>
          <p><strong>Status:</strong> ${updateData.status}</p>
          <p><strong>Created:</strong> ${new Date(updateData.createdAt).toLocaleString()}</p>
        </div>
        
        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px; margin: 20px 0;">
          <h4 style="margin-top: 0;">Current Status:</h4>
          <p style="line-height: 1.6;">${updateData.currentStatus}</p>
        </div>
        
        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h4 style="margin-top: 0;">Requested Changes:</h4>
          <p style="line-height: 1.6;">${updateData.changes}</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background-color: #fef3c7; border-radius: 8px;">
          <p style="margin: 0; color: #92400e;">
            <strong>Action Required:</strong> Please review and process this agent update request.
          </p>
        </div>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        
        <p style="color: #6b7280; font-size: 14px;">
          This is an automated notification from the AI Agent Platform update system.
        </p>
      </div>
    `

    return this.sendEmail({
      to: process.env.UPDATES_EMAIL || "updates@aiagentplatform.com",
      subject: `Agent Update Request: ${updateData.agentName}`,
      html,
    })
  }

  async sendAgentRequestNotification(requestData: any): Promise<boolean> {
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">New Agent Request Received</h2>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="margin-top: 0; color: #1e40af;">Request Details</h3>
          <p><strong>Request ID:</strong> ${requestData.requestId}</p>
          <p><strong>Agent Name:</strong> ${requestData.name}</p>
          <p><strong>Complexity:</strong> <span style="color: ${this.getComplexityColor(requestData.complexity)};">${requestData.complexity.toUpperCase()}</span></p>
          <p><strong>Status:</strong> ${requestData.status}</p>
          <p><strong>Created:</strong> ${new Date(requestData.createdAt).toLocaleString()}</p>
          ${requestData.userEmail ? `<p><strong>User Email:</strong> ${requestData.userEmail}</p>` : ""}
          ${requestData.userName ? `<p><strong>User Name:</strong> ${requestData.userName}</p>` : ""}
        </div>
        
        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px; margin: 20px 0;">
          <h4 style="margin-top: 0;">Purpose:</h4>
          <p style="line-height: 1.6;">${requestData.purpose}</p>
        </div>
        
        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h4 style="margin-top: 0;">Requirements & Details:</h4>
          <p style="line-height: 1.6;">${requestData.requirements}</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background-color: #fef3c7; border-radius: 8px;">
          <p style="margin: 0; color: #92400e;">
            <strong>Action Required:</strong> Please review and process this agent request.
          </p>
        </div>
        
        <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;">
        
        <p style="color: #6b7280; font-size: 14px;">
          This is an automated notification from the AI Agent Platform request system.
        </p>
      </div>
    `

    return this.sendEmail({
      to: process.env.AGENT_REQUESTS_EMAIL || "requests@aiagentplatform.com",
      subject: `New Agent Request: ${requestData.name}`,
      html,
    })
  }

  private getPriorityColor(priority: string): string {
    switch (priority?.toLowerCase()) {
      case "high":
        return "#dc2626"
      case "medium":
        return "#d97706"
      case "low":
        return "#059669"
      default:
        return "#6b7280"
    }
  }

  private getComplexityColor(complexity: string): string {
    switch (complexity?.toLowerCase()) {
      case "advanced":
        return "#dc2626"
      case "intermediate":
        return "#d97706"
      case "basic":
        return "#059669"
      default:
        return "#6b7280"
    }
  }
}
