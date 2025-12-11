"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { ChevronDown, ArrowRight } from "lucide-react"

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<number[]>([0])

  const faqs = [
    {
      question: "Is Portifol.com really free?",
      answer:
        "Yes! Portifol.com is completely free for all students and young professionals. You get unlimited portfolio edits, all templates, and basic AI suggestions at no cost. Fresher AI Pro is optional if you want advanced features.",
    },
    {
      question: "Do I need Fresher AI Pro?",
      answer:
        "No, Fresher AI Pro is optional. The free plan includes basic AI suggestions to improve your portfolio. Fresher AI Pro just adds more advanced features like auto-generated descriptions and tone optimization.",
    },
    {
      question: "Can I customize the templates?",
      answer:
        "All templates are fully customizable. You can change colors, fonts, layout, and add your own content. Create something that truly represents you.",
    },
    {
      question: "Can I export my portfolio?",
      answer:
        "Yes, you can export your portfolio as PDF or HTML. You can also use a custom domain or share your portfolio link directly.",
    },
    {
      question: "Can I change my portfolio URL?",
      answer: "Yes, you can customize your portfolio URL to something memorable like portifol.com/your-name.",
    },
    {
      question: "How does Fresher AI work?",
      answer:
        "Fresher AI analyzes your portfolio content and suggests improvements to make your writing clearer, more professional, and more compelling. You can accept or reject any suggestions.",
    },
    {
      question: "Is my data private and secure?",
      answer:
        "Yes, your portfolio is private by default. You control who can see it. All data is encrypted and stored securely.",
    },
    {
      question: "What if I want to delete my portfolio?",
      answer:
        "You can delete your portfolio anytime from your account settings. All your data will be permanently removed.",
    },
    {
      question: "Can I use Portifol for team/company portfolios?",
      answer:
        "Portifol is designed for individual portfolios. For team portfolios, check out our For Colleges page for partnership options.",
    },
    {
      question: "How do I get support?",
      answer:
        "Contact us at support@portifol.com or visit our contact page. We respond to all inquiries within 24 hours.",
    },
    {
      question: "Can I import from other portfolio builders?",
      answer:
        "We're working on import features. For now, you can copy and paste your content from other portfolio builders.",
    },
    {
      question: "Is there a mobile app?",
      answer:
        "Portifol is fully mobile-responsive and works great on phones and tablets. A native app is on our roadmap.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards, PayPal, and Apple Pay. If you need other payment methods, contact our sales team.",
    },
    {
      question: "Can I cancel Fresher AI Pro anytime?",
      answer: "Yes, you can cancel your Fresher AI Pro subscription anytime. No questions asked, no cancellation fees.",
    },
    {
      question: "Do you offer student discounts?",
      answer:
        "Portifol is free for students! Fresher AI Pro may have student discount options. Contact us to learn more.",
    },
  ]

  const toggleItem = (index: number) => {
    setOpenItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/40 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Frequently Asked Questions</h1>
          <p className="text-xl text-foreground/70 text-balance">
            Find answers to common questions about Portifol and how to use it.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass rounded-xl overflow-hidden transition-all duration-300">
              <button
                onClick={() => toggleItem(index)}
                className="w-full p-6 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <h3 className="text-lg font-semibold text-left">{faq.question}</h3>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openItems.includes(index) ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openItems.includes(index) && (
                <div className="px-6 pb-6 border-t border-border/40">
                  <p className="text-foreground/70">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-2xl mx-auto text-center glass rounded-3xl p-12">
          <h2 className="text-3xl font-bold mb-4">Still have questions?</h2>
          <p className="text-lg text-foreground/70 mb-8">
            Can't find the answer you're looking for? Get in touch with our support team.
          </p>
          <Button asChild className="rounded-full">
            <Link href="/contact">
              Contact us
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
