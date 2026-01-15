"use client"

import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0)

  const slides = [
    {
      title: "Drag & Drop Builder",
      description: "Create stunning websites",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Custom Templates",
      description: "Professional designs ready to use",
      color: "from-blue-500 to-purple-500",
    },
    {
      title: "Publish Instantly",
      description: "Go live in seconds",
      color: "from-pink-500 to-orange-500",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [slides.length])

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-secondary/30 px-4 py-12 md:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">Nova Builder</div>
          <Button variant="outline" className="rounded-full bg-transparent">
            Sign In
          </Button>
        </div>

        {/* Hero Content */}
        <div className="mb-12 text-center">
          <div className="mb-4 text-sm font-medium text-muted-foreground">REALLY EASY TO USE</div>
          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            <span className="text-gradient">Create a Website</span>
            <br />
            <span className="text-foreground">for Your Project Fast</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
            Simple landing page builder for makers, startups and SaaS businesses. No code required.
          </p>
          <Button
            size="lg"
            className="h-14 rounded-full bg-gradient-to-r from-primary to-accent px-8 text-lg font-semibold text-white shadow-lg hover:shadow-xl transition-all"
          >
            Start Free Website
          </Button>

          {/* Social Proof */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-10 w-10 rounded-full border-2 border-background bg-gradient-to-br from-primary/80 to-accent/80"
                />
              ))}
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-5 w-5 fill-primary text-primary" />
              ))}
            </div>
          </div>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <div className="relative rounded-2xl bg-gray-900 p-3 shadow-2xl">
            {/* Laptop Screen */}
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-gradient-to-br from-purple-50 to-blue-50">
              {/* Animated Content Inside Laptop */}
              <div className="h-full w-full p-8">
                {/* Mock Browser Chrome */}
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 rounded-md bg-white/50 px-3 py-1 text-xs text-gray-600">novabuilder.com</div>
                </div>

                {/* Animated Content Slides */}
                <div className="relative h-full">
                  {slides.map((slide, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-all duration-700 ${
                        index === activeSlide ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                    >
                      <div className="flex h-full flex-col items-center justify-center space-y-6">
                        {/* Gradient Icon */}
                        <div className={`h-24 w-24 rounded-2xl bg-gradient-to-br ${slide.color} shadow-lg`} />

                        {/* Text Content */}
                        <div className="space-y-2 text-center">
                          <h3 className="text-2xl font-bold text-gray-800">{slide.title}</h3>
                          <p className="text-gray-600">{slide.description}</p>
                        </div>

                        {/* Mock UI Elements */}
                        <div className="space-y-3 w-full max-w-md">
                          <div className="h-12 rounded-lg bg-white shadow-md" />
                          <div className="h-12 rounded-lg bg-white shadow-md" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveSlide(index)}
                      className={`h-2 rounded-full transition-all ${
                        index === activeSlide ? "w-8 bg-primary" : "w-2 bg-gray-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            {/* Laptop Bottom */}
            <div className="mt-1 h-2 rounded-b-xl bg-gray-800" />
            <div className="mx-auto h-1 w-32 rounded-b-lg bg-gray-700" />
          </div>
        </div>
      </div>
    </section>
  )
}
