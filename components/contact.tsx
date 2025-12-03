"use client"

import { Mail, Phone, Github, Linkedin } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-primary/5 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Get In Touch</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl mx-auto">
          <a
            href="mailto:hilwanaakumalla@gmail.com"
            className="flex items-center gap-4 p-6 bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all group"
          >
            <Mail size={32} className="text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="text-sm text-muted-foreground">Primary Email</p>
              <p className="font-semibold text-foreground">hilwanaakumalla@gmail.com</p>
            </div>
          </a>

          <a
            href="mailto:2300030840cseh@gmail.com"
            className="flex items-center gap-4 p-6 bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all group"
          >
            <Mail size={32} className="text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="text-sm text-muted-foreground">Secondary Email</p>
              <p className="font-semibold text-foreground">2300030840cseh@gmail.com</p>
            </div>
          </a>

          <a
            href="tel:+919398920488"
            className="flex items-center gap-4 p-6 bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all group"
          >
            <Phone size={32} className="text-primary group-hover:scale-110 transition-transform" />
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-semibold text-foreground">+91 9398920488</p>
            </div>
          </a>

          <div className="flex items-center gap-4 p-6 bg-card rounded-lg border border-border">
            <div className="flex gap-4">
              <a
                href="https://github.com/Hilwana-97"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <Github size={32} />
              </a>
              <a
                href="https://www.linkedin.com/in/hilwana-akumalla-9366442a8/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <Linkedin size={32} />
              </a>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Social Links</p>
              <p className="font-semibold text-foreground">GitHub & LinkedIn</p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12 pt-8 border-t border-border">
          <p className="text-muted-foreground">© 2025 Hilwana Akumalla. All rights reserved.</p>
        </div>
      </div>
    </section>
  )
}
