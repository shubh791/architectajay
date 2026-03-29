"use client"

import { useEffect, useRef } from "react"
import { ArrowDown, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  const heroRef = useRef(null)

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!heroRef.current) return
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      const x = (clientX / innerWidth - 0.5) * 20
      const y = (clientY / innerHeight - 0.5) * 20
      
      const image = heroRef.current.querySelector('.hero-image')
      if (image) {
        image.style.transform = `translate(${x}px, ${y}px) scale(1.1)`
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <div className="hero-image absolute inset-0 transition-transform duration-300 ease-out">
          <Image
            src="/images/hero-architecture.jpg"
            alt="Modern architectural visualization"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
      </div>

      {/* Floating Geometric Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-10 w-32 h-32 border border-primary/20 rounded-full animate-float" />
        <div className="absolute top-1/3 right-20 w-24 h-24 border border-primary/30 rotate-45 animate-float animation-delay-200" />
        <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-primary/10 rounded-full animate-float animation-delay-400" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 pt-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="overflow-hidden mb-4">
            <p className="text-primary font-medium tracking-widest uppercase text-sm animate-fade-in-up">
              Architect & 3D Designer
            </p>
          </div>
          
          <div className="overflow-hidden mb-6">
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight animate-fade-in-up animation-delay-100">
              Transforming
              <span className="block text-primary">Visions</span>
              Into Reality
            </h1>
          </div>

          <div className="overflow-hidden mb-10">
            <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
              Transforming architectural concepts into immersive environments that redefine modern living through innovation, visualization, and precision.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
            <Button
              onClick={() => scrollToSection("#projects")}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              View Projects
            </Button>
            <Button
              onClick={() => scrollToSection("#contact")}
              variant="outline"
              size="lg"
              className="border-foreground/20 text-foreground hover:bg-foreground/5 rounded-full px-8 py-6 text-base font-medium transition-all duration-300 hover:scale-105"
            >
              <Play className="w-4 h-4 mr-2" />
              Contact Me
            </Button>
          </div>

          {/* Stats Preview */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in-up animation-delay-400">
            <div className="text-center">
              <p className="font-serif text-3xl md:text-4xl font-bold text-primary">5+</p>
              <p className="text-sm text-muted-foreground mt-1">Years Exp.</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-3xl md:text-4xl font-bold text-primary">120+</p>
              <p className="text-sm text-muted-foreground mt-1">Projects</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-3xl md:text-4xl font-bold text-primary">100%</p>
              <p className="text-sm text-muted-foreground mt-1">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <button
          onClick={() => scrollToSection("#about")}
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          aria-label="Scroll to About section"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>
    </section>
  )
}
