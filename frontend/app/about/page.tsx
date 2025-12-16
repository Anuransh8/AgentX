"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  Target,
  Eye,
  TrendingUp,
  Award,
  Calendar,
  Linkedin,
  Twitter,
  Github,
  ArrowRight,
  Sparkles,
  Zap,
  Globe,
  Heart,
} from "lucide-react"
import Link from "next/link"
import Footer from "@/components/footer"
import { useState, useEffect } from "react"

export default function AboutPage() {
  const [counters, setCounters] = useState({
    agents: 0,
    users: 0,
    partnerships: 0,
    countries: 0,
  })

  // Animate counters on page load
  useEffect(() => {
    const targets = { agents: 50000, users: 10000, partnerships: 150, countries: 45 }
    const duration = 2000
    const steps = 60

    const increment = {
      agents: targets.agents / steps,
      users: targets.users / steps,
      partnerships: targets.partnerships / steps,
      countries: targets.countries / steps,
    }

    let currentStep = 0
    const timer = setInterval(() => {
      if (currentStep < steps) {
        setCounters({
          agents: Math.floor(increment.agents * currentStep),
          users: Math.floor(increment.users * currentStep),
          partnerships: Math.floor(increment.partnerships * currentStep),
          countries: Math.floor(increment.countries * currentStep),
        })
        currentStep++
      } else {
        setCounters(targets)
        clearInterval(timer)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [])

  const founders = [
    {
      name: "Sarah Chen",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Former AI researcher at Google with 10+ years in machine learning. Sarah envisioned a world where anyone could create intelligent agents without coding expertise.",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "Marcus Rodriguez",
      role: "Co-Founder & CTO",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Ex-Microsoft engineer who led the development of Azure AI services. Marcus brings deep technical expertise in scalable AI infrastructure.",
      linkedin: "#",
      github: "#",
    },
    {
      name: "Dr. Aisha Patel",
      role: "Co-Founder & Head of AI",
      image: "/placeholder.svg?height=200&width=200",
      bio: "PhD in Computer Science from Stanford, former Tesla AI team member. Aisha ensures our agents are both powerful and ethical.",
      linkedin: "#",
      twitter: "#",
    },
    {
      name: "James Thompson",
      role: "Co-Founder & COO",
      image: "/placeholder.svg?height=200&width=200",
      bio: "Former VP of Operations at Stripe. James scales our platform to serve millions while maintaining exceptional user experience.",
      linkedin: "#",
    },
  ]

  const achievements = [
    {
      icon: Users,
      title: "Platform Launch",
      description: "Successfully launched our beta platform",
      date: "March 2024",
      color: "bg-blue-100 text-blue-600",
    },
    {
      icon: Award,
      title: "TechCrunch Disrupt Winner",
      description: "Won Best AI Startup at TechCrunch Disrupt",
      date: "June 2024",
      color: "bg-green-100 text-green-600",
    },
    {
      icon: TrendingUp,
      title: "Series A Funding",
      description: "Raised $15M Series A led by Andreessen Horowitz",
      date: "September 2024",
      color: "bg-purple-100 text-purple-600",
    },
    {
      icon: Globe,
      title: "Global Expansion",
      description: "Expanded to 45+ countries worldwide",
      date: "December 2024",
      color: "bg-orange-100 text-orange-600",
    },
    {
      icon: Sparkles,
      title: "Enterprise Launch",
      description: "Launched enterprise solutions for Fortune 500",
      date: "January 2025",
      color: "bg-pink-100 text-pink-600",
    },
  ]

  const timeline = [
    {
      year: "2023",
      title: "The Spark",
      description:
        "Sarah and Marcus met at an AI conference, discussing the complexity barrier in AI adoption. The idea for democratizing AI agent creation was born.",
    },
    {
      year: "Early 2024",
      title: "Building the Dream Team",
      description:
        "Dr. Aisha Patel and James Thompson joined as co-founders, bringing world-class AI expertise and operational excellence.",
    },
    {
      year: "March 2024",
      title: "First Prototype",
      description:
        "After months of development, we launched our MVP with 100 beta users. The response was overwhelming - we knew we were onto something big.",
    },
    {
      year: "Today",
      title: "Scaling Impact",
      description:
        "With 10,000+ users and 50,000+ agents created, we're just getting started on our mission to democratize AI.",
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6">
            <Badge className="bg-white/10 text-white border-white/20 mb-4">
              <Sparkles className="mr-2 h-4 w-4" />
              Our Story
            </Badge>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Empowering the Future with
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-purple-200">
              {" "}
              Intelligent Agents
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
            From an idea to impact — discover our journey and the minds behind the mission.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50">
              Meet Our Team
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
              Our Journey
            </Button>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Story</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Every great platform starts with a simple question. Ours was: "Why should creating AI agents be so
              complicated?"
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-200 to-purple-200 hidden md:block"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  <div className="flex-1 md:pr-8">
                    <Card className={`${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <CardHeader>
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline" className="text-blue-600 border-blue-200">
                            {item.year}
                          </Badge>
                        </div>
                        <CardTitle className="text-xl">{item.title}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600">{item.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline dot */}
                  <div className="hidden md:flex w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg z-10"></div>

                  <div className="flex-1 md:pl-8"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Quote */}
          <div className="mt-20 text-center">
            <blockquote className="text-2xl md:text-3xl font-light text-gray-700 italic max-w-4xl mx-auto">
              "We didn't just build a product — we built a platform to enable intelligence."
            </blockquote>
            <div className="mt-4 text-gray-500">— Sarah Chen, Founder & CEO</div>
          </div>
        </div>
      </section>

      {/* Founders & Co-Founders */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Founders</h2>
            <p className="text-lg text-gray-600">The visionary minds who turned an ambitious idea into reality</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {founders.map((founder, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="mb-4">
                    <img
                      src={founder.image || "/placeholder.svg"}
                      alt={founder.name}
                      className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-blue-100"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-1">{founder.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{founder.role}</p>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{founder.bio}</p>

                  <div className="flex justify-center space-x-3">
                    {founder.linkedin && (
                      <a href={founder.linkedin} className="text-gray-400 hover:text-blue-600 transition-colors">
                        <Linkedin className="h-5 w-5" />
                      </a>
                    )}
                    {founder.twitter && (
                      <a href={founder.twitter} className="text-gray-400 hover:text-blue-400 transition-colors">
                        <Twitter className="h-5 w-5" />
                      </a>
                    )}
                    {founder.github && (
                      <a href={founder.github} className="text-gray-400 hover:text-gray-900 transition-colors">
                        <Github className="h-5 w-5" />
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Achievements */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Achievements</h2>
            <p className="text-lg text-gray-600">Milestones that mark our journey toward democratizing AI</p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                {counters.agents.toLocaleString()}+
              </div>
              <div className="text-gray-600">Agents Created</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">
                {counters.users.toLocaleString()}+
              </div>
              <div className="text-gray-600">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">{counters.partnerships}+</div>
              <div className="text-gray-600">Partnerships</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">{counters.countries}+</div>
              <div className="text-gray-600">Countries</div>
            </div>
          </div>

          {/* Timeline of achievements */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className={`p-3 rounded-lg ${achievement.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{achievement.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            <Calendar className="mr-1 h-3 w-3" />
                            {achievement.date}
                          </Badge>
                        </div>
                        <p className="text-gray-600 text-sm">{achievement.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Vision & Mission */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Target className="h-6 w-6 text-blue-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To simplify intelligent automation for everyone. We believe that creating AI agents should be as easy
                  as writing an email, not as complex as building a rocket ship.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Eye className="h-6 w-6 text-purple-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Our Vision</h2>
                </div>
                <p className="text-lg text-gray-700 leading-relaxed">
                  To become the go-to ecosystem for customizable AI agents worldwide. We envision a future where every
                  business, regardless of size, can harness the power of AI to transform their operations.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Our Core Values</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Zap className="h-5 w-5 text-blue-600" />
                    <span className="text-gray-700">Innovation without complexity</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-green-600" />
                    <span className="text-gray-700">User-centric design</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-purple-600" />
                    <span className="text-gray-700">Global accessibility</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="h-5 w-5 text-orange-600" />
                    <span className="text-gray-700">Excellence in execution</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Journey */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Journey</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Be part of the AI revolution. Whether you're a developer, business owner, or AI enthusiast, there's a place
            for you in our community.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link href="/account">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Start Building Agents
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="border-gray-600 text-white hover:bg-gray-800 bg-transparent">
              Explore Opportunities
            </Button>
          </div>

          <div className="flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Linkedin className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Twitter className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <Github className="h-6 w-6" />
            </a>
          </div>
        </div>
      </section>

      <Footer isHomepage={false} />
    </div>
  )
}
