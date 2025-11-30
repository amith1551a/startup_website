"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export function Header() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Don't show header on dashboard pages (they have their own layout)
  if (pathname?.startsWith("/dashboard")) {
    return null;
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/formation", label: "Formation" },
    { href: "/immigration", label: "Immigration" },
    { href: "/it-support", label: "IT Support" },
    { href: "/packages", label: "Packages" },
  ];

  return (
    <header 
      className={`sticky top-0 z-50 border-b border-primary-100 transition-all duration-300 ${
        scrolled 
          ? "bg-background/95 backdrop-blur-md shadow-sm" 
          : "bg-background"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link 
          href="/" 
          className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-200"
        >
          <img 
            src="/fintech-logo.jpg" 
            alt="FinTech Solutions Logo" 
            className="h-10 w-auto object-contain"
          />
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-all duration-200 relative group px-3 py-2 rounded-[10px] ${
                pathname === link.href
                  ? "text-blue-600 font-bold bg-blue-500/20 backdrop-blur-md border border-blue-500/30"
                  : "text-text/70 hover:text-blue-600 hover:bg-blue-500/20 hover:backdrop-blur-md hover:border hover:border-blue-500/30"
              }`}
            >
              {link.label}
            </Link>
          ))}
          
          {!session ? (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm" className="shadow-md hover:shadow-lg transition-all duration-200 hover:bg-primary-50 text-text/70 hover:text-primary-500 rounded-[10px]">
                  Login
                </Button>
              </Link>
              <Link href="/signup" className="inline-block">
                <Button size="sm" className="shadow-md hover:shadow-xl transition-all duration-200 bg-blue-600 hover:bg-blue-700 hover:scale-105 text-white rounded-[10px]">
                  Sign Up
                </Button>
              </Link>
            </>
          ) : (
            <Link href="/dashboard">
              <Button size="sm" className="shadow-md hover:shadow-lg transition-shadow bg-primary-600 hover:bg-primary-700 text-black rounded-[10px]">
                Dashboard
              </Button>
            </Link>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-[10px] hover:bg-primary-50 transition-colors text-primary-500"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-primary-100 bg-background">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium py-2 rounded-[10px] px-2 ${
                  pathname === link.href
                    ? "text-primary-500 font-bold bg-primary-50"
                    : "text-text/70 hover:text-primary-500 hover:bg-primary-50"
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-primary-100">
              {!session ? (
                <>
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full rounded-[10px] border-primary-500 text-primary-500">
                      Login
                    </Button>
                  </Link>
                  <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full rounded-[10px] bg-primary-600 hover:bg-primary-700 text-white">Sign Up</Button>
                  </Link>
                </>
              ) : (
                <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full rounded-[10px] bg-primary-600 hover:bg-primary-700 text-white">Dashboard</Button>
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

