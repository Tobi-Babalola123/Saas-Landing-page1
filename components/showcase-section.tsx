"use client"

import { useEffect, useRef } from "react"

const websites = [
  { id: 1, color: "from-purple-500 to-pink-500" },
  { id: 2, color: "from-blue-500 to-cyan-500" },
  { id: 3, color: "from-orange-500 to-red-500" },
  { id: 4, color: "from-green-500 to-emerald-500" },
  { id: 5, color: "from-indigo-500 to-purple-500" },
  { id: 6, color: "from-pink-500 to-rose-500" },
  { id: 7, color: "from-yellow-500 to-orange-500" },
  { id: 8, color: "from-teal-500 to-blue-500" },
]

function WebsiteCard({ color }: { color: string }) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = scrollRef.current
    if (!element) return

    let animationId: number
    let scrollPosition = 0

    const animate = () => {
      scrollPosition += 0.5
      if (scrollPosition >= element.scrollHeight / 2) {
        scrollPosition = 0
      }
      element.scrollTop = scrollPosition
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <div className="group relative h-80 overflow-hidden rounded-2xl bg-card shadow-lg transition-all hover:shadow-xl">
      <div ref={scrollRef} className="h-full overflow-hidden" style={{ scrollBehavior: "auto" }}>
        <div className="space-y-4 p-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="space-y-3">
              <div className={`h-32 rounded-lg bg-gradient-to-br ${color}`} />
              <div className="h-4 w-3/4 rounded bg-muted" />
              <div className="h-4 w-1/2 rounded bg-muted/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ShowcaseSection() {
  return (
    <section className="bg-[var(--dark-section)] px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-white md:text-5xl">Built with Nova Builder</h2>
          <p className="text-xl text-white/80">
            We are serving over <span className="font-bold text-white">104,000</span> fantastic websites.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {websites.map((website) => (
            <WebsiteCard key={website.id} color={website.color} />
          ))}
        </div>
      </div>
    </section>
  )
}
