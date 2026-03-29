"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, MessageCircle, Linkedin, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const contactMethods = [
  {
    icon: Mail,
    title: "Email",
    description: "Send your project inquiry via email.",
    action: "Send Email",
    href: "mailto:ajaypanghal97@gmail.com",
    color: "from-red-500/10 to-orange-500/10",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    description: "Chat instantly for project discussion.",
    action: "Chat Now",
    href: "https://wa.me/9991053310",
    color: "from-green-500/10 to-emerald-500/10",
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    description: "Connect professionally and view updates.",
    action: "Visit Profile",
    href: "https://www.linkedin.com/in/ar-ajay-panghal-351988247/",
    color: "from-blue-500/10 to-cyan-500/10",
  },
]

export function ContactSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 md:py-32 bg-card relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            Get in Touch
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Contact Me
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Feel free to connect for architectural projects, collaborations, or professional inquiries.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {contactMethods.map((method, index) => {
            const IconComponent = method.icon
            return (
              <a
                key={method.title}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative bg-background border border-border rounded-2xl p-8 text-center hover:border-primary/50 hover:shadow-2xl transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${method.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                    <IconComponent className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {method.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-6">
                    {method.description}
                  </p>
                  
                  <Button
                    variant="ghost"
                    className="text-primary font-medium group-hover:bg-primary group-hover:text-primary-foreground rounded-full transition-all duration-300"
                  >
                    {method.action}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </a>
            )
          })}
        </div>

        {/* Additional CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-background border border-border rounded-full">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-muted-foreground text-sm">Available for new projects</span>
          </div>
        </div>
      </div>
    </section>
  )
}
