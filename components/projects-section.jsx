"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    id: 1,
    title: "Modern Residence Design",
    category: "Residential",
    description:
      "Contemporary residential elevation showcasing clean lines, natural lighting, and modern architectural elements.",
    image: "/images/project-residence.jpg",
  },
  {
    id: 2,
    title: "Luxury Villa Exterior",
    category: "Exterior",
    description:
      "Premium exterior visualization focusing on elegance, landscaping, and architectural balance.",
    image: "/images/project-villa.jpg",
  },
  {
    id: 3,
    title: "Interior Staircase Concept",
    category: "Interior",
    description:
      "Sophisticated interior staircase design with artistic lighting and luxury finishes.",
    image: "/images/project-staircase.jpg",
  },
  {
    id: 4,
    title: "Commercial Outlet Design",
    category: "Commercial",
    description:
      "Retail commercial space visualization designed for brand presence and customer engagement.",
    image: "/images/project-commercial.jpg",
  },
  {
    id: 5,
    title: "Mixed-Use Building Concept",
    category: "Commercial",
    description:
      "Modern mixed-use elevation combining commercial functionality with architectural aesthetics.",
    image: "/images/project-mixeduse.jpg",
  },
]

const categories = ["All", "Residential", "Interior", "Exterior", "Commercial"]

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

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

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 md:py-32 bg-card relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div>
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
              Selected Work
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Featured Projects
            </h2>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className={`group relative bg-background rounded-2xl overflow-hidden border border-border hover:border-primary/50 hover:shadow-2xl transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Category */}
                <div className="absolute top-4 left-4">
                  <span className="px-4 py-1.5 text-xs font-medium tracking-wider uppercase bg-background/90 backdrop-blur-sm text-foreground rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>
            </article>
          ))}

          {/* LinkedIn Card */}
          <article
            className={`group relative bg-primary rounded-2xl overflow-hidden transition-all duration-500 flex flex-col justify-center items-center p-8 text-center ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: `${filteredProjects.length * 100}ms` }}
          >
            <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <ExternalLink className="w-8 h-8 text-primary-foreground" />
            </div>

            <h3 className="font-serif text-xl font-semibold text-primary-foreground mb-3">
              More Projects & Certificates
            </h3>

            <p className="text-primary-foreground/80 text-sm mb-6">
              Explore additional architectural projects, professional
              certifications, and design work on my LinkedIn profile.
            </p>

            <Button
              asChild
              variant="secondary"
              className="rounded-full px-6 hover:scale-105 transition-transform"
            >
              <a
                href="https://www.linkedin.com/in/ar-ajay-panghal-351988247/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit LinkedIn
              </a>
            </Button>
          </article>
        </div>
      </div>
    </section>
  )
}