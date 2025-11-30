"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-24 gradient-blue text-white">
      {/* Animated background elements with hexagonal accents */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl"></div>
        {/* Hexagonal decorative elements */}
        <div className="absolute top-10 right-20 w-20 h-20 hexagon bg-white/10 animate-hex-float"></div>
        <div className="absolute bottom-20 left-20 w-16 h-16 hexagon bg-white/15 animate-hex-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Ready to Launch Your US Business?
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Join thousands of international entrepreneurs who have successfully
            launched their US businesses with our platform.
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row mb-10">
            <Link href="/signup">
              <Button
                size="lg"
                className="text-lg px-10 py-7 bg-white/20 backdrop-blur-md border border-white/30 text-black hover:bg-white/30 shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 font-semibold group rounded-[12px]"
              >
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/book-consultation">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-10 py-7 bg-white/20 backdrop-blur-md border-2 border-white/30 text-black hover:bg-white/30 transition-all duration-300 hover:scale-105 font-semibold rounded-[12px] shadow-lg"
              >
                Schedule a Consultation
              </Button>
            </Link>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm md:text-base">
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle2 className="h-5 w-5 text-techBlue" />
              <span>No credit card required</span>
            </div>
            <div className="hidden sm:block text-white/50">•</div>
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle2 className="h-5 w-5 text-techBlue" />
              <span>Free consultation</span>
            </div>
            <div className="hidden sm:block text-white/50">•</div>
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle2 className="h-5 w-5 text-techBlue" />
              <span>Expert support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

