"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Lightbulb, Users, Zap, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/40 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            Helping students present themselves professionally
          </h1>
          <p className="text-xl text-foreground/70 text-balance">
            Portifol is on a mission to make portfolio creation free, fast, and powerful for every student.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-12 text-center mb-20">
            <p className="text-lg text-foreground/70 mb-4">Our mission</p>
            <h2 className="text-4xl font-bold">
              Empower students to present their best selves to the world, backed by AI that understands their potential.
            </h2>
          </div>

          {/* Story */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">The story</h3>
              <p className="text-lg text-foreground/70 leading-relaxed mb-4">
                We started Portifol because we saw brilliant students struggling to present themselves effectively. A
                student with amazing projects, skills, and experience was losing opportunities simply because they
                didn't have a professional portfolio.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed mb-4">
                At the same time, we built Fresher AI to help students write better. When we combined these two ideas,
                we realized we could solve a real problem: students deserved an easy, free way to build professional
                portfolios with AI assistance.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Portifol was born. Free for all students. Powered by Fresher AI. Made with love by Collide Co.
              </p>
            </div>

            {/* Company Info */}
            <div className="mt-12 pt-12 border-t border-border">
              <h3 className="text-2xl font-bold mb-6">A Collide Co product</h3>
              <p className="text-lg text-foreground/70 mb-8">
                Portifol is created by Collide Co, a company building AI-powered tools for students and young
                professionals. We also created Fresher AI for writing assistance.
              </p>

              {/* Related Products */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    name: "Fresher AI",
                    description: "AI writing assistant for better emails and content",
                  },
                  {
                    name: "Connect Camp",
                    description: "Networking platform for students and professionals",
                  },
                  {
                    name: "Elevated Sites",
                    description: "Web design platform for personal brands",
                  },
                ].map((product) => (
                  <div key={product.name} className="glass rounded-xl p-6">
                    <h4 className="font-bold mb-2">{product.name}</h4>
                    <p className="text-sm text-foreground/70">{product.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Our values</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Zap,
                title: "Simplicity",
                description: "Building simple, beautiful products that solve real problems.",
              },
              {
                icon: Users,
                title: "Accessibility",
                description: "Making professional tools free and available to everyone.",
              },
              {
                icon: Heart,
                title: "Student-first design",
                description: "Every feature is designed with student needs in mind.",
              },
              {
                icon: Lightbulb,
                title: "AI for empowerment",
                description: "Using AI to help students succeed, not replace them.",
              },
            ].map((value, idx) => (
              <div key={idx} className="glass rounded-2xl p-8">
                <value.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-foreground/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16">Built by passionate people</h2>

          <p className="text-lg text-foreground/70 text-center mb-12">
            The Portifol team is made up of designers, engineers, and students who are passionate about helping other
            students succeed.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Chen", role: "Co-founder & CEO" },
              { name: "Alex Martinez", role: "Co-founder & CTO" },
              { name: "Jordan Park", role: "Design Lead" },
            ].map((member) => (
              <div key={member.name} className="glass rounded-2xl p-8 text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4"></div>
                <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                <p className="text-sm text-foreground/60">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-2xl mx-auto text-center glass rounded-3xl p-12">
          <h2 className="text-4xl font-bold mb-6">Join our mission</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Help students present themselves professionally with a free portfolio builder.
          </p>
          <Button asChild size="lg" className="rounded-full">
            <Link href="/">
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
