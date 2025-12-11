"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, Users, Award, Zap } from "lucide-react"

export default function ForCollegesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/40 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Help your students showcase their achievements.
          </h1>
          <p className="text-xl text-foreground/70 text-balance">
            Partner with Portifol to give your students free access to professional portfolio building tools.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Benefits for colleges</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: TrendingUp,
                title: "Higher internship placement",
                description: "Students with portfolios are 3x more likely to get internship offers.",
              },
              {
                icon: Award,
                title: "Professional student portfolios",
                description: "All your students get access to beautifully designed, professional portfolios.",
              },
              {
                icon: Users,
                title: "Simple onboarding",
                description: "Easy integration. No technical setup required. Works with your existing systems.",
              },
              {
                icon: Zap,
                title: "Accessible and free",
                description: "Free for all students. No cost to your institution. Completely accessible.",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="glass rounded-2xl p-8">
                <benefit.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-foreground/70">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { number: "50K+", label: "Student portfolios created" },
              { number: "95%", label: "User satisfaction" },
              { number: "20 min", label: "Average setup time" },
              { number: "100%", label: "Free for students" },
            ].map((stat, idx) => (
              <div key={idx} className="glass rounded-xl p-6 text-center">
                <p className="text-4xl font-bold text-primary mb-2">{stat.number}</p>
                <p className="text-foreground/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How partnership works</h2>

          <div className="space-y-8">
            {[
              {
                step: 1,
                title: "Contact us",
                description: "Reach out to discuss partnership opportunities and your institution's needs.",
              },
              {
                step: 2,
                title: "Custom setup",
                description: "We configure Portifol with your branding and integrate with your systems.",
              },
              {
                step: 3,
                title: "Launch for students",
                description: "Your students get free access to Portifol portfolio builder.",
              },
              {
                step: 4,
                title: "Watch success grow",
                description: "Track student adoption and see improved internship placement rates.",
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">What colleges get</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "Free Portifol access for all students",
              "Branded portal with your college name",
              "Integration with your student systems",
              "Analytics dashboard and reporting",
              "Dedicated support and onboarding",
              "Custom templates for your programs",
              "Faculty resources and guides",
              "Annual partnership meetings",
            ].map((item) => (
              <div key={item} className="glass rounded-lg p-4 flex items-center gap-3">
                <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center glass rounded-3xl p-12">
          <h2 className="text-4xl font-bold mb-6">Ready to partner with Collide Co?</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Give your students free access to professional portfolio building tools.
          </p>
          <Button asChild size="lg" className="rounded-full">
            <Link href="/contact">
              Get in touch
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
