"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const skills = [
  { name: "Revit", level: 95 },
  { name: "AutoCAD", level: 90 },
  { name: "SketchUp", level: 85 },
  { name: "Lumion", level: 88 },
]

export function AboutSection() {
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 bg-card relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Side */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-20"
            }`}
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0">
              
              {/* Decorative Frame */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-primary/30 rounded-2xl" />
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-primary/10 rounded-2xl" />

              {/* Image */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-background">
                <Image
                  src="/images/architect-portrait.jpg"
                  alt="Ajay Panghal - Architect"
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -right-6 top-1/4 bg-background shadow-xl rounded-xl p-4 animate-float">
                <p className="font-serif text-3xl font-bold text-primary">5+</p>
                <p className="text-xs text-muted-foreground">
                  Years Experience
                </p>
              </div>

              <div className="absolute -left-6 bottom-1/4 bg-background shadow-xl rounded-xl p-4 animate-float animation-delay-300">
                <p className="font-serif text-3xl font-bold text-primary">
                  120+
                </p>
                <p className="text-xs text-muted-foreground">
                  Projects Delivered
                </p>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-20"
            }`}
          >
            <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
              About Me
            </p>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              I am Ajay Panghal
            </h2>

            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              An Architect and 3D Designer dedicated to creating impactful
              interior and exterior environments through innovation,
              visualization, and precision.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-10">
              My expertise includes 3D visualization, elevation design, and
              spatial planning — delivering elegant architectural solutions that
              balance aesthetics and functionality. I work with clients across
              India, the US, and the Middle East to bring their architectural
              visions to life.
            </p>

            {/* Skills */}
            <div>
              <h3 className="font-semibold text-foreground mb-6">
                Professional Skills
              </h3>

              <div className="space-y-5">
                {skills.map((skill, index) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {skill.level}%
                      </span>
                    </div>

                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : "0%",
                          transitionDelay: `${index * 150 + 500}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}