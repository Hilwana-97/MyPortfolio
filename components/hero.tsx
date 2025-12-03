"use client"

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-primary/10 to-background py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-6">Full Stack Developer</h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Building beautiful, scalable web applications with modern technologies. Passionate about creating exceptional
          user experiences and clean code.
        </p>
        <a
          href="#projects"
          className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
        >
          View My Work
        </a>
      </div>
    </section>
  )
}
