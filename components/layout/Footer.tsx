import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Services",
      links: [
        { href: "/formation", label: "Company Formation" },
        { href: "/immigration", label: "Immigration Services" },
        { href: "/it-support", label: "IT/MSP Support" },
      ],
    },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About Us" },
        { href: "/contact", label: "Contact" },
        { href: "/faq", label: "FAQ" },
      ],
    },
    {
      title: "Resources",
      links: [
        { href: "/resources", label: "Blog" },
        { href: "/book-consultation", label: "Book Consultation" },
      ],
    },
    {
      title: "Legal",
      links: [
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/terms", label: "Terms of Service" },
      ],
    },
  ];

  return (
    <footer className="border-t-2 border-primary-200 bg-gradient-to-br from-gray-50 via-blue-50 to-sky-50 text-black">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <Link 
              href="/" 
              className="flex items-center gap-3 mb-6 group"
            >
              <img
                src="/fintech-logo.jpg"
                alt="FinTech Solutions Logo"
                className="h-12 w-auto object-contain group-hover:opacity-80 transition-opacity"
              />
            </Link>
            <p className="text-sm text-gray-700 leading-relaxed max-w-md mb-6">
              Your complete platform for launching and growing your US business. 
              From company formation to immigration services and IT support - we've got you covered.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span className="h-2 w-2 rounded-full bg-techBlue animate-pulse"></span>
              <span>All services operational</span>
            </div>
          </div>
          
          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="font-semibold mb-6 text-black text-lg">{section.title}</h3>
              <ul className="space-y-4 text-sm">
                {section.links.map((link) => (
                  <li key={link.href}>
              <Link 
                href={link.href} 
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200 inline-block hover:translate-x-1 transform transition-transform group rounded-[8px] px-1"
              >
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-300">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-700">
              &copy; {currentYear} <span className="text-black font-semibold">FinTech Solutions</span>. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm">
              <Link 
                href="/privacy" 
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200 rounded-[8px] px-1"
              >
                Privacy Policy
              </Link>
              <Link 
                href="/terms" 
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200 rounded-[8px] px-1"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

