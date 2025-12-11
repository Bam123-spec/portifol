"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Zap, Brain, Lightbulb } from "lucide-react"

export default function FresherAIPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-primary/10 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-semibold text-primary mb-4">Powered by Advanced AI</p>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Even better with Fresher AI</h1>
          <p className="text-xl text-foreground/70 mb-8 text-balance">
            Let AI help you write better, faster. Fresher AI improves your portfolio content with intelligent
            suggestions.
          </p>
          <Button asChild size="lg" className="rounded-full">
            <Link href="/pricing">
              Learn more
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">What Fresher AI can do</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Sparkles,
                title: "Rewrite your About Me",
                description: "Get professional versions of your bio that highlight your strengths and personality.",
              },
              {
                icon: Zap,
                title: "Improve project descriptions",
                description: "Transform simple project descriptions into compelling narratives that showcase impact.",
              },
              {
                icon: Brain,
                title: "Auto-generate skills",
                description: "AI identifies and suggests relevant skills based on your projects and experience.",
              },
              {
                icon: Lightbulb,
                title: "Pull from study notes",
                description: "Let AI extract achievements and key points from your notes and documents.",
              },
            ].map((feature, idx) => (
              <div key={idx} className="glass rounded-2xl p-8">
                <feature.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-foreground/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">See the difference</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Before */}
            <div className="glass rounded-2xl p-8">
              <p className="text-sm font-semibold text-foreground/60 mb-4">BEFORE</p>
              <h3 className="text-lg font-bold mb-4">Your original text:</h3>
              <p className="text-foreground/70 leading-relaxed">
                I made a website that helps people find restaurants. It has a search feature and shows reviews. I used
                React and a database.
              </p>
            </div>

            {/* After */}
            <div className="glass rounded-2xl p-8 border-2 border-primary/30">
              <p className="text-sm font-semibold text-primary mb-4">AFTER (Fresher AI)</p>
              <h3 className="text-lg font-bold mb-4">Improved version:</h3>
              <p className="text-foreground/70 leading-relaxed">
                Developed a restaurant discovery platform with intelligent search and review aggregation. Engineered a
                scalable React frontend paired with a robust relational database, enabling users to discover dining
                options and make informed decisions based on community insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Flow */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">How it works</h2>

          <div className="space-y-4">
            {[
              { step: 1, label: "You write", color: "from-blue-500 to-blue-600" },
              { step: 2, label: "Fresher AI analyzes", color: "from-purple-500 to-purple-600" },
              { step: 3, label: "Get suggestions", color: "from-pink-500 to-pink-600" },
              { step: 4, label: "Portifol publishes", color: "from-green-500 to-green-600" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-bold flex-shrink-0`}
                >
                  {item.step}
                </div>
                <div className="flex-1 glass rounded-lg p-4">
                  <p className="font-semibold">{item.label}</p>
                </div>
                {idx < 3 && <ArrowRight className="text-primary flex-shrink-0" size={24} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Simple pricing</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Free */}
            <div className="glass rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-2">Basic AI</h3>
              <p className="text-foreground/60 mb-6">Included with Free plan</p>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Limited suggestions
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Basic rewrites
                </li>
              </ul>
            </div>

            {/* Pro */}
            <div className="glass rounded-2xl p-8 border-2 border-primary/30">
              <h3 className="text-2xl font-bold mb-2">Fresher AI Pro</h3>
              <p className="text-foreground/60 mb-6">$9/month</p>
              <ul className="space-y-3 text-sm mb-8">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Unlimited suggestions
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Advanced rewrites
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Tone optimization
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  Priority support
                </li>
              </ul>
              <Button asChild className="w-full rounded-full">
                <Link href="/pricing">Upgrade to Pro</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center glass rounded-3xl p-12">
          <h2 className="text-4xl font-bold mb-6">Ready to level up your portfolio?</h2>
          <p className="text-lg text-foreground/70 mb-8">Try Fresher AI Pro to unlock advanced writing assistance.</p>
          <Button asChild size="lg" className="rounded-full">
            <Link href="/pricing">
              See pricing
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
