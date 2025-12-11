"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, User, FileText, Wand2, Share2 } from "lucide-react"

export default function HowItWorksPage() {
  const steps = [
    {
      number: 1,
      title: "Create your account",
      description: "Sign up with email and set your portfolio name",
      icon: User,
      details: "It takes less than 2 minutes. No credit card required.",
    },
    {
      number: 2,
      title: "Choose a template",
      description: "Pick from our collection of beautiful designs",
      icon: FileText,
      details: "All templates are fully customizable and mobile-responsive.",
    },
    {
      number: 3,
      title: "Fill in your information",
      description: "Add your bio, projects, skills, and experience",
      icon: User,
      details: "Start with guided prompts to make it easy.",
    },
    {
      number: 4,
      title: "Let Fresher AI improve your writing",
      description: "Get AI suggestions to polish your content",
      icon: Wand2,
      details: "Optional but highly recommended. Accept or reject suggestions.",
    },
    {
      number: 5,
      title: "Publish and share",
      description: "Your portfolio is live and ready to share",
      icon: Share2,
      details: "Get a unique link, use a custom domain, or export.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/40 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Launch your portfolio in 5 simple steps</h1>
          <p className="text-xl text-foreground/70 text-balance">
            From signup to sharing. We've made it as easy as possible.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="absolute left-12 top-32 w-0.5 h-20 bg-gradient-to-b from-primary/50 to-primary/10"></div>
                )}

                <div className="flex gap-8">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                      <step.icon className="w-10 h-10 text-white" />
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="flex-1 pt-4">
                    <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
                    <p className="text-lg text-foreground/70 mb-4">{step.description}</p>
                    <p className="text-sm text-foreground/60 bg-muted/30 rounded-lg p-3">{step.details}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Summary */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Quick timeline</h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { time: "2 min", label: "Sign up" },
              { time: "3 min", label: "Choose template" },
              { time: "10 min", label: "Fill info" },
              { time: "5 min", label: "AI polish" },
              { time: "1 min", label: "Publish" },
            ].map((item, idx) => (
              <div key={idx} className="glass rounded-xl p-6 text-center">
                <p className="text-2xl font-bold text-primary mb-2">{item.time}</p>
                <p className="text-sm text-foreground/70">{item.label}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-foreground/60 mt-8">Total: ~21 minutes to a professional portfolio</p>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Portifol?</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Fast to setup",
                description: "No complicated settings or technical knowledge required.",
              },
              {
                title: "AI-powered",
                description: "Fresher AI helps you write better and stand out.",
              },
              {
                title: "Mobile-ready",
                description: "Your portfolio looks great on all devices.",
              },
              {
                title: "Free forever",
                description: "Create and use your portfolio for free. No hidden fees.",
              },
              {
                title: "Fully customizable",
                description: "Make it yours. Change colors, fonts, layout, and content.",
              },
              {
                title: "Easy to share",
                description: "Get a link, custom domain, or export as PDF.",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="glass rounded-xl p-6 flex gap-4">
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">{benefit.title}</h3>
                  <p className="text-sm text-foreground/70">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-2xl mx-auto text-center glass rounded-3xl p-12">
          <h2 className="text-4xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Follow these 5 steps and have a professional portfolio ready to share.
          </p>
          <Button asChild size="lg" className="rounded-full">
            <Link href="/">
              Start now
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
