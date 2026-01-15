"use client"

import { useEffect, useRef, useState } from "react"
import { Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Startup Founder",
    content:
      "Nova Builder helped me launch my startup landing page in just one day. The AI features are incredibly helpful!",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Product Manager",
    content: "The ease of use is unmatched. I built a complete website without writing a single line of code.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Designer",
    content: "Beautiful templates and great customization options. My clients love the results!",
    rating: 5,
  },
  {
    id: 4,
    name: "David Kim",
    role: "Developer",
    content: "Even as a developer, I use Nova Builder for quick prototypes. It saves me so much time.",
    rating: 5,
  },
  {
    id: 5,
    name: "Lisa Anderson",
    role: "Marketing Director",
    content: "Perfect for launching marketing campaigns quickly. The built-in SEO tools are fantastic.",
    rating: 5,
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Entrepreneur",
    content: "This platform made my dream website a reality. Highly recommend to all makers!",
    rating: 5,
  },
]

function TestimonialCard({ testimonial }: { testimonial: (typeof testimonials)[0] }) {
  return (
    <div className="flex-shrink-0 w-80 rounded-2xl bg-card p-6 shadow-sm">
      <div className="mb-4 flex gap-1">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-primary text-primary" />
        ))}
      </div>
      <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{testimonial.content}</p>
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/80 to-accent/80" />
        <div>
          <div className="font-semibold">{testimonial.name}</div>
          <div className="text-sm text-muted-foreground">{testimonial.role}</div>
        </div>
      </div>
    </div>
  )
}

export function TestimonialsSection() {
  const scrollRef1 = useRef<HTMLDivElement>(null)
  const scrollRef2 = useRef<HTMLDivElement>(null)
  const [, setUpdate] = useState(0)

  useEffect(() => {
    const scroll1 = scrollRef1.current
    const scroll2 = scrollRef2.current
    if (!scroll1 || !scroll2) return

    let animationId: number
    let scrollPosition1 = 0
    let scrollPosition2 = 0

    const animate = () => {
      // First row scrolls right
      scrollPosition1 += 1
      if (scroll1.scrollWidth && scrollPosition1 >= scroll1.scrollWidth / 2) {
        scrollPosition1 = 0
      }
      scroll1.scrollLeft = scrollPosition1

      // Second row scrolls left
      scrollPosition2 -= 1
      if (scrollPosition2 <= 0) {
        scrollPosition2 = scroll2.scrollWidth / 2
      }
      scroll2.scrollLeft = scrollPosition2

      animationId = requestAnimationFrame(animate)
    }

    // Start animation after a brief delay to ensure content is loaded
    const timeout = setTimeout(() => {
      animationId = requestAnimationFrame(animate)
    }, 100)

    return () => {
      clearTimeout(timeout)
      if (animationId) cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <section className="overflow-hidden py-20 md:py-32">
      <div className="mb-16 text-center">
        <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
          Wall Of <span className="text-gradient">Love</span>
        </h2>
        <p className="text-lg text-muted-foreground">See what our customers are saying about us</p>
      </div>

      {/* First Row - Scrolls Right */}
      <div ref={scrollRef1} className="mb-6 flex gap-6 overflow-x-hidden" style={{ scrollBehavior: "auto" }}>
        <div className="flex gap-6">
          {[...testimonials, ...testimonials].map((testimonial, index) => (
            <TestimonialCard key={`row1-${index}`} testimonial={testimonial} />
          ))}
        </div>
      </div>

      {/* Second Row - Scrolls Left */}
      <div ref={scrollRef2} className="flex gap-6 overflow-x-hidden" style={{ scrollBehavior: "auto" }}>
        <div className="flex gap-6">
          {[...testimonials.slice().reverse(), ...testimonials.slice().reverse()].map((testimonial, index) => (
            <TestimonialCard key={`row2-${index}`} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}
