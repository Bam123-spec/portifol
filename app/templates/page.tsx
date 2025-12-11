"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { ArrowRight } from "lucide-react"

interface Template {
  id: string
  name: string
  category: string
  tags: string[]
  image: string
  description: string
}

const templates: Template[] = [
  {
    id: "1",
    name: "Minimal Elegance",
    category: "Minimal",
    tags: ["Clean", "Modern", "Professional"],
    image: "placeholder",
    description: "Clean and simple design that lets your work shine",
  },
  {
    id: "2",
    name: "Creative Canvas",
    category: "Creative",
    tags: ["Bold", "Visual", "Designer"],
    image: "placeholder",
    description: "Perfect for designers and creative professionals",
  },
  {
    id: "3",
    name: "Academic Focus",
    category: "Academic",
    tags: ["Research", "Scholarly", "Professional"],
    image: "placeholder",
    description: "Ideal for researchers and academics",
  },
  {
    id: "4",
    name: "One Pager",
    category: "One-page",
    tags: ["Compact", "Quick", "Overview"],
    image: "placeholder",
    description: "Everything on a single page",
  },
  {
    id: "5",
    name: "Dark Matter",
    category: "Dark",
    tags: ["Modern", "Sophisticated", "Tech"],
    image: "placeholder",
    description: "Sleek dark theme for tech-savvy professionals",
  },
  {
    id: "6",
    name: "Colorful Dreams",
    category: "Creative",
    tags: ["Vibrant", "Playful", "Unique"],
    image: "placeholder",
    description: "Stand out with vibrant colors and personality",
  },
  {
    id: "7",
    name: "Corporate Pro",
    category: "Minimal",
    tags: ["Business", "Formal", "Classic"],
    image: "placeholder",
    description: "Traditional corporate aesthetic with modern touch",
  },
  {
    id: "8",
    name: "Portfolio Plus",
    category: "Creative",
    tags: ["Projects", "Showcase", "Gallery"],
    image: "placeholder",
    description: "Showcase your best work with visual galleries",
  },
  {
    id: "9",
    name: "Student Starter",
    category: "Academic",
    tags: ["Simple", "Free", "Student"],
    image: "placeholder",
    description: "Perfect template for your first portfolio",
  },
  {
    id: "10",
    name: "Startup Ready",
    category: "Creative",
    tags: ["Modern", "Tech", "Startup"],
    image: "placeholder",
    description: "Built for startup founders and tech entrepreneurs",
  },
  {
    id: "11",
    name: "Personal Brand",
    category: "Minimal",
    tags: ["Brand", "Professional", "Personal"],
    image: "placeholder",
    description: "Build your personal brand with style",
  },
  {
    id: "12",
    name: "Timeline Master",
    category: "Academic",
    tags: ["Timeline", "Experience", "Chronological"],
    image: "placeholder",
    description: "Emphasize your career journey and experience",
  },
]

export default function TemplatesPage() {
  const [activeFilter, setActiveFilter] = useState("All")

  const categories = ["All", "Minimal", "Creative", "Academic", "One-page", "Dark"]

  const filteredTemplates = activeFilter === "All" ? templates : templates.filter((t) => t.category === activeFilter)

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/40 to-background">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">Templates</h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto text-balance">
            Choose from our collection of beautifully designed portfolio templates. Minimal, bold, creative, and
            academic layouts for every style.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 sticky top-16 z-40 bg-background/95 backdrop-blur-sm border-b border-border/40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeFilter === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground/70 hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTemplates.map((template, index) => (
              <Link key={template.id} href={`/templates/${template.id}`}>
                <div
                  className="group glass rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer h-full flex flex-col"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {/* Image Placeholder */}
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl opacity-20">📱</div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-lg mb-2">{template.name}</h3>
                      <p className="text-sm text-foreground/70 mb-4">{template.description}</p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {template.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-muted text-xs text-foreground/70 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Preview Button */}
                    <Button
                      variant="outline"
                      className="w-full rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                    >
                      Preview
                      <ArrowRight className="ml-2" size={16} />
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Found your template?</h2>
          <p className="text-lg text-foreground/70 mb-8">Customize it with your information and publish in minutes.</p>
          <Button asChild size="lg" className="rounded-full">
            <Link href="/templates">
              Start with this template
              <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
