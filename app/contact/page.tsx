"use client"

import type React from "react"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Twitter, HelpCircle, CheckCircle } from "lucide-react"
import { useState } from "react"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Get in touch</h1>
          <p className="text-xl text-foreground/70 text-balance">
            Have a question or feedback? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border/40 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border/40 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border/40 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="How can we help?"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  className="w-full px-4 py-2 rounded-lg bg-muted border border-border/40 focus:outline-none focus:ring-2 focus:ring-primary h-32 resize-none"
                  placeholder="Your message here..."
                  required
                ></textarea>
              </div>
              <Button type="submit" className="w-full rounded-lg">
                {submitted ? (
                  <>
                    <CheckCircle className="mr-2" size={18} />
                    Message sent!
                  </>
                ) : (
                  "Send message"
                )}
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            {/* Email */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Email Support</h3>
                  <p className="text-foreground/70 mb-3">We respond within 24 hours</p>
                  <a href="mailto:support@portifol.com" className="text-primary font-medium hover:underline">
                    support@portifol.com
                  </a>
                </div>
              </div>
            </div>

            {/* Business Inquiries */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Linkedin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Business Inquiries</h3>
                  <p className="text-foreground/70 mb-3">Partnerships and collaborations</p>
                  <a href="mailto:hello@portifol.com" className="text-primary font-medium hover:underline">
                    hello@portifol.com
                  </a>
                </div>
              </div>
            </div>

            {/* Help Center */}
            <div className="glass rounded-xl p-6">
              <div className="flex items-start gap-4">
                <HelpCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-2">Help Center</h3>
                  <p className="text-foreground/70 mb-3">Check our knowledge base</p>
                  <Link href="/faq" className="text-primary font-medium hover:underline">
                    Browse FAQ
                  </Link>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="glass rounded-xl p-6">
              <h3 className="font-semibold mb-4">Follow us</h3>
              <div className="flex gap-4">
                <a href="#" className="text-primary hover:opacity-70 transition-opacity">
                  <Twitter size={20} />
                </a>
                <a href="#" className="text-primary hover:opacity-70 transition-opacity">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
