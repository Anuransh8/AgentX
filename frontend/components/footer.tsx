import Link from "next/link"
import { Facebook, Linkedin, Github, Youtube, Plus, Settings, GraduationCap } from "lucide-react"

interface FooterProps {
  isHomepage: boolean
}

export default function Footer({ isHomepage }: FooterProps) {
  if (isHomepage) {
    return (
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Social Media Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Github className="h-6 w-6" />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  <Youtube className="h-6 w-6" />
                </a>
              </div>
            </div>

            {/* Agent Creation Guide */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Get Started</h3>
              <p className="text-gray-400 mb-4">Learn how to build your first agent — step-by-step.</p>
              <Link href="/services" className="text-blue-400 hover:text-blue-300 transition-colors">
                View Creation Guide →
              </Link>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link
                  href="/account"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  New Agent Making
                </Link>
                <Link
                  href="/account"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <Settings className="h-4 w-4" />
                  Agent Creation
                </Link>
                <Link
                  href="/#tutorial"
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <GraduationCap className="h-4 w-4" />
                  Tutorial Guide
                </Link>
              </div>
            </div>

            {/* Copyright */}
            <div>
              <h3 className="text-lg font-semibold mb-4">AI Agent Platform</h3>
              <p className="text-gray-400">© 2025 AI Agent Platform. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    )
  }

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              <Link href="/account" className="block text-gray-400 hover:text-white transition-colors">
                New Agent Creation
              </Link>
              <Link href="/account" className="block text-gray-400 hover:text-white transition-colors">
                Access Agents
              </Link>
              <Link href="/services" className="block text-gray-400 hover:text-white transition-colors">
                Services Page
              </Link>
              <Link href="/" className="block text-gray-400 hover:text-white transition-colors">
                Back to Home
              </Link>
            </div>
          </div>

          {/* Support & Help */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support & Help</h3>
            <div className="space-y-2">
              <Link href="/account" className="block text-gray-400 hover:text-white transition-colors">
                Request Update for Agent
              </Link>
              <Link href="/services" className="block text-gray-400 hover:text-white transition-colors">
                Help / Docs
              </Link>
              <Link href="/support" className="block text-gray-400 hover:text-white transition-colors">
                Contact Support
              </Link>
            </div>
          </div>

          {/* Social Media Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div>
            <p className="text-gray-400">© 2025 AI Agent Platform. All rights reserved.</p>
            <p className="text-gray-500 text-sm mt-2">Built with 💻 by the Engineering Team.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
