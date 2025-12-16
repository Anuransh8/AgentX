"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, ArrowRight, Star, Globe, Zap, MessageSquare, BarChart3, Shield, Users, Sparkles } from "lucide-react"
import Link from "next/link"
import Footer from "@/components/footer"
import AuthModal from "@/components/auth-modal"

export default function HomePage() {
  const [showAuthModal, setShowAuthModal] = useState(false)

  const features = [
    {
      icon: Globe,
      title: "Web Browsing",
      description: "Agents can browse the web and gather information",
    },
    {
      icon: Zap,
      title: "Automation",
      description: "Automate repetitive tasks and workflows",
    },
    {
      icon: MessageSquare,
      title: "Chat Interface",
      description: "Interactive conversational capabilities",
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "Data analysis and reporting features",
    },
  ]

  const updates = [
    {
      title: "Enhanced Agent Builder",
      description: "New drag-and-drop interface for creating agents",
      date: "2025-01-15",
      type: "Feature",
    },
    {
      title: "Performance Improvements",
      description: "Faster agent response times and better reliability",
      date: "2025-01-10",
      type: "Update",
    },
    {
      title: "New Integration Options",
      description: "Connect with popular APIs and services",
      date: "2025-01-05",
      type: "Feature",
    },
  ]

  const reviews = [
    {
      name: "Sarah Johnson",
      role: "Product Manager",
      content:
        "This platform has revolutionized how we handle customer support. Our AI agents are incredibly efficient.",
      rating: 5,
    },
    {
      name: "Mike Chen",
      role: "Developer",
      content: "The ease of creating and deploying agents is amazing. Great documentation and support too.",
      rating: 5,
    },
    {
      name: "Emily Davis",
      role: "Business Owner",
      content: "Automated our entire lead qualification process. ROI was visible within the first month.",
      rating: 5,
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Create Intelligent AI Agents
              <span className="text-blue-600"> Effortlessly</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Build, configure, and deploy AI agents that automate your workflows, enhance customer experiences, and
              drive business growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => setShowAuthModal(true)} className="text-lg px-8 py-3">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-3 bg-transparent">
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use It */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600">Get started in three simple steps</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Define Your Agent",
                description: "Specify what you want your agent to do and how it should behave",
              },
              {
                step: "2",
                title: "Configure Features",
                description: "Choose from our library of capabilities or request custom functionality",
              },
              {
                step: "3",
                title: "Deploy & Monitor",
                description: "Launch your agent and track its performance with real-time analytics",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Tutorial */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Learn with Our Interactive Tutorial</h2>
              <p className="text-lg text-gray-600 mb-6">
                Watch our comprehensive guide that walks you through creating your first AI agent. From basic setup to
                advanced configurations, we've got you covered.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Agent creation fundamentals</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Advanced feature configuration</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  <span>Best practices and optimization</span>
                </li>
              </ul>
              <Button size="lg">
                <Play className="mr-2 h-5 w-5" />
                Start Tutorial
              </Button>
            </div>
            <div className="bg-gray-800 rounded-lg aspect-video flex items-center justify-center">
              <Button variant="secondary" size="lg">
                <Play className="mr-2 h-8 w-8" />
                Play Video
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Updates */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Recent Updates</h2>
            <p className="text-lg text-gray-600">Stay up to date with our latest improvements</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {updates.map((update, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={update.type === "Feature" ? "default" : "secondary"}>{update.type}</Badge>
                    <span className="text-sm text-gray-500">{update.date}</span>
                  </div>
                  <CardTitle className="text-lg">{update.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{update.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features of Agents */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Agent Capabilities</h2>
            <p className="text-lg text-gray-600">Discover what your AI agents can accomplish</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Reviews and Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Reviews */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">What Our Users Say</h2>
              <div className="space-y-6">
                {reviews.map((review, index) => (
                  <Card key={index}>
                    <CardContent className="pt-6">
                      <div className="flex items-center mb-4">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-600 mb-4">"{review.content}"</p>
                      <div>
                        <div className="font-semibold">{review.name}</div>
                        <div className="text-sm text-gray-500">{review.role}</div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Services</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Self-Service Agent Builder</h3>
                    <p className="text-gray-600">Create agents yourself with our intuitive tools and templates.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Professional Engineering</h3>
                    <p className="text-gray-600">Get expert help for complex integrations and custom solutions.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Enterprise Support</h3>
                    <p className="text-gray-600">24/7 support, SLA guarantees, and dedicated account management.</p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <Link href="/services">
                  <Button size="lg">
                    Explore All Services
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer isHomepage={true} />
      <AuthModal open={showAuthModal} onOpenChange={setShowAuthModal} />
    </div>
  )
}
