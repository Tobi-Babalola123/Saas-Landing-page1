import { Button } from "@/components/ui/button"
import { Sparkles, Palette, Wand2 } from "lucide-react"

export function ContentSections() {
  return (
    <>
      {/* CTA Section 1 */}
      <section className="bg-gradient-to-br from-primary to-accent px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-8 text-4xl font-bold text-white md:text-5xl">
            Ready to Launch Your
            <br />
            Independent Project?
          </h2>
          <Button
            size="lg"
            className="h-16 rounded-full bg-white px-12 text-lg font-semibold text-primary shadow-lg hover:bg-white/90 hover:shadow-xl transition-all"
          >
            Start Now
          </Button>
        </div>
      </section>

      {/* Feature Sections */}
      <section className="px-4 py-20 md:py-32">
        <div className="mx-auto max-w-6xl space-y-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">Create a Website</h2>
              <h3 className="mb-6 text-3xl font-bold text-gradient md:text-4xl">Quickly and Easily</h3>
              <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
                With our intuitive drag-and-drop builder, you can create a stunning website in minutes. No technical
                skills required.
              </p>
              <Button size="lg" className="rounded-full">
                Get Started
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 p-8">
                <div className="relative h-full rounded-xl bg-white shadow-xl overflow-hidden">
                  {/* Drag & Drop Interface Illustration */}
                  <div className="absolute inset-0 p-6 flex flex-col gap-4">
                    {/* Toolbar */}
                    <div className="flex gap-2">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-8 w-8 rounded-lg bg-primary/20" />
                      ))}
                    </div>
                    {/* Canvas Area */}
                    <div className="flex-1 rounded-lg border-2 border-dashed border-primary/30 p-4 space-y-3">
                      <div className="h-12 rounded-lg bg-gradient-to-r from-primary/30 to-accent/30 animate-pulse" />
                      <div className="h-20 rounded-lg bg-primary/20" />
                      <div className="h-16 rounded-lg bg-accent/20" />
                    </div>
                  </div>
                  {/* Floating Element */}
                  <div className="absolute top-1/2 right-8 h-16 w-16 rounded-xl bg-primary shadow-lg animate-bounce" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-accent/10 to-primary/10 p-8">
                <div className="relative h-full rounded-xl bg-white shadow-xl overflow-hidden">
                  {/* Customization Panel Illustration */}
                  <div className="absolute inset-0 p-6">
                    <div className="grid grid-cols-2 gap-4 h-full">
                      {/* Preview Area */}
                      <div className="col-span-2 h-1/2 rounded-lg bg-gradient-to-br from-purple-100 to-blue-100 p-4">
                        <div className="h-full rounded-lg bg-white shadow-inner flex items-center justify-center">
                          <Palette className="h-16 w-16 text-primary/40" />
                        </div>
                      </div>
                      {/* Color Options */}
                      <div className="space-y-2">
                        <div className="h-10 rounded-lg bg-gradient-to-r from-red-400 to-pink-400" />
                        <div className="h-10 rounded-lg bg-gradient-to-r from-blue-400 to-purple-400" />
                        <div className="h-10 rounded-lg bg-gradient-to-r from-green-400 to-teal-400" />
                      </div>
                      {/* Style Options */}
                      <div className="space-y-2">
                        <div className="h-10 rounded-lg bg-primary/30" />
                        <div className="h-10 rounded-lg bg-accent/30" />
                        <div className="h-10 rounded-lg bg-primary/20" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">Effortless</h2>
              <h3 className="mb-6 text-3xl font-bold text-gradient md:text-4xl">Content Customization</h3>
              <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
                Customize every aspect of your website with our powerful yet simple editing tools. Make it truly yours.
              </p>
              <Button size="lg" className="rounded-full">
                Learn More
              </Button>
            </div>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">AI Co-Pilot: Your</h2>
              <h3 className="mb-6 text-3xl font-bold text-gradient md:text-4xl">Web Design Assistant</h3>
              <p className="mb-6 text-lg text-muted-foreground leading-relaxed">
                Let AI help you create the perfect website. Get suggestions, generate content, and optimize your design
                with smart recommendations.
              </p>
              <Button size="lg" className="rounded-full">
                Try AI Assistant
              </Button>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 p-8">
                <div className="relative h-full rounded-xl bg-white shadow-xl overflow-hidden">
                  {/* AI Assistant Interface */}
                  <div className="absolute inset-0 p-6 flex flex-col gap-4">
                    {/* AI Chat Messages */}
                    <div className="flex-1 space-y-3 overflow-hidden">
                      {/* User Message */}
                      <div className="flex justify-end">
                        <div className="max-w-[70%] rounded-2xl bg-primary/20 px-4 py-2">
                          <p className="text-sm">Create a hero section</p>
                        </div>
                      </div>
                      {/* AI Response */}
                      <div className="flex gap-2">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                          <Sparkles className="h-4 w-4 text-white" />
                        </div>
                        <div className="flex-1 rounded-2xl bg-accent/20 px-4 py-2">
                          <p className="text-sm">I'll create a stunning hero section for you...</p>
                        </div>
                      </div>
                      {/* AI Generated Preview */}
                      <div className="rounded-lg bg-gradient-to-br from-purple-100 to-blue-100 p-4 space-y-2">
                        <div className="h-6 w-3/4 rounded bg-white/50" />
                        <div className="h-4 w-1/2 rounded bg-white/40" />
                        <div className="h-8 w-24 rounded-full bg-primary/40" />
                      </div>
                    </div>
                    {/* Input Area */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-10 rounded-full bg-gray-100" />
                      <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
                        <Wand2 className="h-5 w-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
