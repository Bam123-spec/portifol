"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"

export default function PricingPage() {
  const plans = [
    {
      name: "Free Plan",
      price: "Free",
      description: "Everything you need to get started",
      cta: "Get started free",
      highlight: true,
      features: [
        "Unlimited portfolio edits",
        "Free templates",
        "Responsive pages",
        "Fresher AI suggestions (limited)",
        "Custom domain support",
        "Mobile optimization",
        "Email support",
      ],
    },
    {
      name: "Fresher AI Pro",
      price: "$9",
      period: "/month",
      description: "Advanced AI for serious portfolios",
      cta: "Upgrade to Pro",
      highlight: false,
      features: [
        "Advanced AI rewrites",
        "Auto-generated descriptions",
        "AI tone optimization",
        "Priority rendering",
        "Unlimited AI suggestions",
        "Premium templates",
        "Priority support",
        "Analytics insights",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/40 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Free for all students.</h1>
          <p className="text-xl text-foreground/70 text-balance">
            Start free with all the essentials. Upgrade to Fresher AI Pro when you're ready for advanced features.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-3xl overflow-hidden transition-all duration-300 ${
                  plan.highlight ? "glass shadow-xl border-2 border-primary/20 md:scale-105" : "glass hover:shadow-lg"
                }`}
              >
                <div className="p-8">
                  <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
                  <p className="text-foreground/60 text-sm mb-6">{plan.description}</p>

                  {/* Pricing */}
                  <div className="mb-8">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.period && <span className="text-foreground/60">{plan.period}</span>}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button asChild className="w-full rounded-full mb-8" variant={plan.highlight ? "default" : "outline"}>
                    <Link href="/">
                      {plan.cta}
                      <ArrowRight className="ml-2" size={18} />
                    </Link>
                  </Button>

                  {/* Features List */}
                  <div className="space-y-4">
                    <p className="text-sm font-semibold text-foreground/60">What's included:</p>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Feature Comparison</h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-4 px-4 font-semibold">Feature</th>
                  <th className="py-4 px-4 font-semibold text-center">Free</th>
                  <th className="py-4 px-4 font-semibold text-center">Fresher AI Pro</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Portfolio Templates", free: true, pro: true },
                  { name: "Unlimited Edits", free: true, pro: true },
                  { name: "Responsive Design", free: true, pro: true },
                  { name: "Custom Domain", free: true, pro: true },
                  { name: "Basic AI Suggestions", free: true, pro: true },
                  { name: "Advanced AI Rewrites", free: false, pro: true },
                  { name: "Auto-Generated Descriptions", free: false, pro: true },
                  { name: "AI Tone Optimization", free: false, pro: true },
                  { name: "Priority Rendering", free: false, pro: true },
                  { name: "Analytics & Insights", free: false, pro: true },
                  { name: "Priority Support", free: false, pro: true },
                ].map((feature, idx) => (
                  <tr key={idx} className="border-b border-border/50">
                    <td className="py-4 px-4 text-foreground/80">{feature.name}</td>
                    <td className="py-4 px-4 text-center">
                      {feature.free ? (
                        <Check className="w-5 h-5 text-primary mx-auto" />
                      ) : (
                        <span className="text-foreground/30">—</span>
                      )}
                    </td>
                    <td className="py-4 px-4 text-center">
                      {feature.pro ? (
                        <Check className="w-5 h-5 text-primary mx-auto" />
                      ) : (
                        <span className="text-foreground/30">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Common Questions</h2>

          <div className="space-y-4">
            {[
              {
                question: "Is Portifol.com really free?",
                answer:
                  "Yes! The core Portifol features are completely free. Fresher AI Pro is optional for advanced features.",
              },
              {
                question: "Do I need Fresher AI?",
                answer: "No. Fresher AI is optional. You can create a beautiful portfolio with just the free plan.",
              },
              {
                question: "Can I customize the templates?",
                answer:
                  "Absolutely. All templates are fully customizable. Add your content, colors, and personal touch.",
              },
            ].map((faq, idx) => (
              <div key={idx} className="glass rounded-xl p-6">
                <h3 className="font-semibold text-lg mb-2">{faq.question}</h3>
                <p className="text-foreground/70">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/faq" className="text-primary font-semibold hover:underline">
              View all FAQ
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-2xl mx-auto text-center glass rounded-3xl p-12">
          <h2 className="text-4xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-lg text-foreground/70 mb-8">No credit card needed. Launch your portfolio in minutes.</p>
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
