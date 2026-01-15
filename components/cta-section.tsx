import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="bg-gradient-to-br from-primary to-accent px-4 py-20 md:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-8 text-4xl font-bold text-white md:text-5xl lg:text-6xl">
          Ready to Kickstart Your
          <br />
          Website?
        </h2>
        <Button
          size="lg"
          className="h-16 rounded-full bg-white px-12 text-lg font-semibold text-primary shadow-lg hover:bg-white/90 hover:shadow-xl transition-all"
        >
          Launch Now!
        </Button>
      </div>
    </section>
  )
}
