"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"

interface TemplatePreviewProps {
  params: {
    id: string
  }
}

export default function TemplatePreviewPage({ params }: TemplatePreviewProps) {
  // In a real app, fetch template by ID
  const template = {
    id: params.id,
    name: "Minimal Elegance",
    description: "A clean and simple portfolio design that lets your work shine through",
    tags: ["Clean", "Modern", "Professional"],
    sections: ["About Me", "Projects", "Skills", "Experience", "Contact"],
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/templates" className="inline-flex items-center gap-2 text-primary hover:underline mb-8">
          <ArrowLeft size={18} />
          Back to all templates
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Preview Area */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl overflow-hidden min-h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">📱</div>
                <p className="text-foreground/60">Template preview would be rendered here</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Template Info */}
            <div className="glass rounded-2xl p-6">
              <h1 className="text-3xl font-bold mb-4">{template.name}</h1>
              <p className="text-foreground/70 mb-6">{template.description}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {template.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-muted text-xs text-foreground/70 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <Button asChild className="w-full rounded-full mb-3">
                <Link href="/">
                  Use this template
                  <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full rounded-full bg-transparent">
                <Link href="/templates">Back to templates</Link>
              </Button>
            </div>

            {/* Template Sections */}
            <div className="glass rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-4">Template Includes</h3>
              <ul className="space-y-3">
                {template.sections.map((section) => (
                  <li key={section} className="flex items-center gap-2 text-foreground/70">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    {section}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Full Preview Sections */}
        <div className="mt-20 space-y-12">
          <h2 className="text-3xl font-bold mb-8">Example Sections</h2>

          {[
            { title: "About Me", icon: "👤" },
            { title: "Projects", icon: "💼" },
            { title: "Skills", icon: "🎯" },
            { title: "Experience", icon: "📅" },
            { title: "Contact", icon: "📧" },
          ].map((section) => (
            <div key={section.title} className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{section.icon}</span>
                <h3 className="text-2xl font-bold">{section.title}</h3>
              </div>
              <div className="space-y-3">
                <div className="h-4 bg-muted rounded w-full"></div>
                <div className="h-4 bg-muted rounded w-5/6"></div>
                <div className="h-4 bg-muted rounded w-4/6"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}
