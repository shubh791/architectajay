"use client"

import { useEffect, useRef, useState } from "react"
import { Home, Building2, Boxes, FileText, Ruler, HardHat } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Interior Design",
    description: "Designing elegant and functional interior spaces that blend aesthetics, comfort, and modern architectural principles.",
  },
  {
    icon: Building2,
    title: "Exterior & Elevation Design",
    description: "Creating impactful building elevations and facade concepts that define architectural identity and enhance visual appeal.",
  },
  {
    icon: Boxes,
    title: "3D Visualization & Walkthrough",
    description: "High-quality 3D renders and realistic walkthroughs that bring architectural concepts to life with accuracy and clarity.",
  },
  {
    icon: Ruler,
    title: "Planning & Layout Design",
    description: "Efficient space planning and functional layout development ensuring optimal circulation, usability, and compliance with standards.",
  },
  {
    icon: FileText,
    title: "Architectural Drawings",
    description: "Detailed working drawings including floor plans, elevations, sections, and construction documentation for seamless execution.",
  },
  {
    icon: HardHat,
    title: "Structural Drawings",
    description: "Precise structural detailing and reinforcement drawings ensuring safety, durability, and structural integrity of projects.",
  },
]

export function ServicesSection() {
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
      id="services"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            What I Offer
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            Professional Services
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Delivering innovative architectural solutions through intelligent planning, precise structural detailing, 
            immersive 3D visualization, and modern design concepts tailored to residential and commercial projects.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <div
                key={service.title}
                className={`group relative p-8 bg-card border border-border rounded-2xl hover:border-primary/50 hover:shadow-2xl transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Hover Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 flex items-center justify-center bg-primary/10 text-primary rounded-xl mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 group-hover:scale-110">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 -translate-x-1/2 -translate-y-1/2 rotate-45 group-hover:bg-primary/10 transition-colors" />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
