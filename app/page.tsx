"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Users, Sparkles, Smartphone } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="slide-up">
              <p className="text-sm font-semibold text-primary mb-4">🎓 For Students & Young Professionals</p>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-balance">
                Launch your student portfolio in 3 minutes.
              </h1>
              <p className="text-xl text-foreground/70 mb-8 text-balance">
                Free AI-powered portfolio builder for students applying to internships, universities, and jobs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link href="/templates">
                    Create your portfolio
                    <ArrowRight className="ml-2" size={18} />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full bg-transparent">
                  <Link href="/templates">View templates</Link>
                </Button>
              </div>
            </div>

            {/* Hero Mockup */}
            <div className="relative h-96 md:h-full slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl"></div>
              <div className="relative glass rounded-3xl p-6 h-full flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                  <div className="h-3 bg-muted rounded w-2/3"></div>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="glass-dark rounded-xl p-3">
                    <p className="text-xs font-semibold text-primary">✨ Improved by Fresher AI</p>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 h-20 bg-muted rounded-lg"></div>
                    <div className="flex-1 h-20 bg-muted rounded-lg"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything you need to impress</h2>
            <p className="text-lg text-foreground/70">Start with free tools, upgrade when you're ready</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: "Free Templates",
                description: "Choose from minimal, creative, and academic designs",
              },
              {
                icon: Sparkles,
                title: "AI-Powered Rewrites",
                description: "Fresher AI improves your writing and descriptions",
              },
              {
                icon: Users,
                title: "Built for Students",
                description: "Designed specifically for your career goals",
              },
              {
                icon: Smartphone,
                title: "Mobile Ready",
                description: "Looks perfect on any device or screen",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="glass rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <feature.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-foreground/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center glass rounded-3xl p-12">
          <h2 className="text-4xl font-bold mb-6">Ready to launch your portfolio?</h2>
          <p className="text-lg text-foreground/70 mb-8">No credit card required. Start creating in seconds.</p>
          <Button asChild size="lg" className="rounded-full">
            <Link href="/templates">
              Create your portfolio
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
