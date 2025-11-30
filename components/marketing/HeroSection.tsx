"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-sky-50 to-primary-50 py-20 lg:py-32">
      {/* Animated background elements with light blue theme */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 via-transparent to-sky-100/30"></div>
        
        {/* Large animated circles */}
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-blue-200/30 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-sky-200/30 blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-primary-200/20 blur-3xl animate-pulse" style={{ animationDelay: "0.5s" }}></div>
        
        {/* Medium decorative circles */}
        <div className="absolute top-32 right-32 h-48 w-48 rounded-full bg-blue-300/20 blur-2xl animate-pulse" style={{ animationDelay: "1.5s" }}></div>
        <div className="absolute bottom-40 left-40 h-40 w-40 rounded-full bg-sky-300/20 blur-2xl animate-pulse" style={{ animationDelay: "2s" }}></div>
        
        {/* Hexagonal decorative elements */}
        <div className="absolute top-20 right-20 w-24 h-24 hexagon bg-blue-300/15 animate-hex-float shadow-lg"></div>
        <div className="absolute bottom-32 left-32 w-16 h-16 hexagon bg-primary-300/20 animate-hex-float shadow-lg" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 right-1/4 w-20 h-20 hexagon bg-sky-300/15 animate-hex-float shadow-lg" style={{ animationDelay: "1s" }}></div>
        
        {/* Wave pattern overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-100/20 to-transparent"></div>
        
        {/* Grid pattern for texture */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        ></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-primary-100 text-accent-blue text-sm font-medium mb-6 animate-fade-in border border-primary-200">
            <Sparkles className="h-4 w-4 text-primary-500" />
            Trusted by 10,000+ Entrepreneurs
          </div>
          
          <h1 className="text-5xl font-bold tracking-tight text-text sm:text-6xl lg:text-7xl mb-6 animate-fade-in-up">
            Launch Your US Business with{" "}
            <span className="gradient-text-blue">
              Confidence
            </span>
          </h1>
          
          <p className="mt-6 text-xl leading-8 text-text/70 sm:text-2xl max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            Complete platform for international entrepreneurs. Company formation,
            immigration services, IT support, and ongoing compliance - all in one
            place.
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8 py-6 group shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 bg-blue-600/80 backdrop-blur-md border border-blue-500/30 hover:bg-blue-600/90 text-white rounded-[10px]">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/book-consultation">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-white/20 backdrop-blur-md border-2 border-white/30 text-black hover:bg-white/30 transition-all duration-300 hover:scale-105 rounded-[10px]">
                Book Free Consultation
              </Button>
            </Link>
          </div>
          
          <p className="mt-6 text-sm text-text-muted flex items-center justify-center gap-2 flex-wrap animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-techBlue"></span>
              No credit card required
            </span>
            <span>•</span>
            <span>Setup in minutes</span>
            <span>•</span>
            <span>Expert support included</span>
          </p>
        </div>
      </div>
    </section>
  );
}

