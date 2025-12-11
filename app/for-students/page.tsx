"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Briefcase, Users, Palette, Code } from "lucide-react"

export default function ForStudentsPage() {
  const useCases = [
    {
      icon: Briefcase,
      title: "Internship applicants",
      description: "Stand out to recruiters with a professional portfolio showcasing your projects and skills.",
      features: ["Project showcase", "Skills highlight", "Easy to share"],
    },
    {
      icon: Users,
      title: "Transfer students",
      description: "Demonstrate your achievements and growth during transfer process with a comprehensive portfolio.",
      features: ["Achievement timeline", "Academic work", "Recommendations"],
    },
    {
      icon: Palette,
      title: "Creators & designers",
      description: "Display your creative work and build your personal brand with beautiful visual galleries.",
      features: ["Visual portfolios", "Case studies", "Custom layouts"],
    },
    {
      icon: Code,
      title: "CS students & developers",
      description: "Showcase your coding projects, GitHub repos, and technical achievements to future employers.",
      features: ["Project repositories", "Code samples", "Tech stack display"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/40 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Perfect for interns, transfers, creators, and job seekers.
          </h1>
          <p className="text-xl text-foreground/70 text-balance">
            No matter your goal, we have the perfect template and tools to help you succeed.
          </p>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {useCases.map((useCase, idx) => (
              <div key={idx} className="glass rounded-2xl p-8">
                <useCase.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">{useCase.title}</h3>
                <p className="text-foreground/70 mb-6">{useCase.description}</p>
                <div className="space-y-2">
                  {useCase.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof Points */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">Why students choose Portifol</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Completely free",
                description: "No credit card, no hidden fees. Free forever for all students.",
              },
              {
                title: "Mobile responsive",
                description:
                  "Your portfolio looks perfect on phones, tablets, and desktops. No responsive design worries.",
              },
              {
                title: "AI-enhanced",
                description: "Fresher AI helps you write better and stand out. Optional but highly effective.",
              },
              {
                title: "Fast setup",
                description: "From signup to published portfolio in just 20 minutes. No technical skills needed.",
              },
              {
                title: "Beautiful templates",
                description: "Choose from minimal, creative, and academic designs made by professional designers.",
              },
              {
                title: "Easy to customize",
                description: "Make it completely yours. Change colors, fonts, layout, and every piece of content.",
              },
            ].map((point, idx) => (
              <div key={idx} className="glass rounded-xl p-6">
                <h3 className="font-bold text-lg mb-2">{point.title}</h3>
                <p className="text-foreground/70">{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Gallery */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Student portfolios made with Portifol</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="glass rounded-2xl overflow-hidden h-64 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center hover:shadow-lg transition-shadow"
              >
                <div className="text-center">
                  <div className="text-4xl mb-2">👤</div>
                  <p className="text-sm text-foreground/60">Student Portfolio {i}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-2xl mx-auto text-center glass rounded-3xl p-12">
          <h2 className="text-4xl font-bold mb-6">Ready to launch yours?</h2>
          <p className="text-lg text-foreground/70 mb-8">Create a professional portfolio in minutes. Free forever.</p>
          <Button asChild size="lg" className="rounded-full">
            <Link href="/templates">
              Get started
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
