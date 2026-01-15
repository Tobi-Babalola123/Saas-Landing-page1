import { Sparkles, Pencil, Star, Rocket, Zap, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: Sparkles,
    title: "AI Powered",
    description: "Create content with AI assistance",
  },
  {
    icon: Pencil,
    title: "100% No Code",
    description: "Build without any coding skills",
  },
  {
    icon: Star,
    title: "UI & UX Ready",
    description: "Beautiful designs out of the box",
  },
  {
    icon: Rocket,
    title: "Custom Code",
    description: "Add your own custom code",
  },
  {
    icon: Zap,
    title: "Create a Blog",
    description: "Built-in blogging platform",
  },
  {
    icon: CreditCard,
    title: "Accept Payments",
    description: "Integrate payments easily",
  },
]

export function FeaturesSection() {
  return (
    <section className="px-4 py-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">Really Easy To Use</h2>
          <h3 className="text-3xl font-bold text-gradient md:text-4xl">Website Builder</h3>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Everything you need to build a beautiful website for your project
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-2xl bg-card p-8 shadow-sm transition-all hover:shadow-md"
            >
              <div className="mb-4 inline-block rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 p-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="rounded-full bg-transparent">
            See All Features
          </Button>
        </div>
      </div>
    </section>
  )
}
