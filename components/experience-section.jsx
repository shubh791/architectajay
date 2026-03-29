"use client"

import { useEffect, useRef, useState } from "react"
import { MapPin, Calendar, Briefcase } from "lucide-react"

const experiences = [
  {
    title: "Junior Architect",
    company: "The AEC Associates",
    period: "Sep 2024 - Present",
    duration: "1 yr 3 mos",
    location: "Noida, Uttar Pradesh",
    type: "On-site",
    highlights: [
      "Worked on US & Middle East projects",
      "Prepared BIM models and drawings",
      "Used Revit & AutoCAD professionally",
    ],
  },
  {
    title: "Freelance Architect",
    company: "Independent Practice",
    period: "Jun 2022 - Present",
    duration: "3 yrs 4 mos",
    location: "Panipat, Haryana",
    type: "On-site",
    highlights: [
      "Interior & furniture design",
      "MEP drawings & presentations",
      "Client-focused solutions",
    ],
  },
  {
    title: "Junior Architect",
    company: "Radiant Architects",
    period: "Aug 2023 - Feb 2024",
    duration: "7 mos",
    location: "Panipat, Haryana",
    type: "On-site",
    highlights: [
      "Residential & commercial projects",
      "Interior layouts & visuals",
      "SketchUp + AutoCAD workflows",
    ],
  },
  {
    title: "Architectural Intern",
    company: "Praveen Chopra & Associates",
    period: "Jan 2022 - Jun 2022",
    duration: "6 mos",
    location: "Panipat, Haryana",
    type: "On-site",
    highlights: [
      "Institutional projects",
      "Prepared drawings",
      "Learned workflow",
    ],
  },
]

export function ExperienceSection() {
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
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-0 w-1/3 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-4">
            My Journey
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
            Work Experience
          </h2>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <div
              key={`${exp.company}-${exp.period}`}
              className={`relative mb-12 last:mb-0 transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:ml-0' : 'md:pl-12 md:ml-auto'}`}>
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg md:-translate-x-1/2 -translate-x-1/2" />
                
                {/* Card */}
                <div className="ml-8 md:ml-0 bg-card border border-border rounded-2xl p-6 hover:border-primary/50 hover:shadow-xl transition-all duration-300 group">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Briefcase className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {exp.title}
                      </h3>
                      <p className="text-primary font-medium">{exp.company}</p>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {exp.period} ({exp.duration})
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </span>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
