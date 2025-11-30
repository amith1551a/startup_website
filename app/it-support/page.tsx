import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Check, Server, Shield, Cloud, Headphones } from "lucide-react";

export const metadata: Metadata = {
  title: "IT Support & MSP Services | Business Platform",
  description: "Comprehensive IT support and managed services for your business. Cloud infrastructure, cybersecurity, monitoring, and 24/7 support.",
  openGraph: {
    title: "IT Support & MSP Services | Business Platform",
    description: "Comprehensive IT support and managed services for your business.",
    type: "website",
  },
};

export default function ITSupportPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <Badge className="mb-4">IT/MSP Services</Badge>
        <h1 className="text-5xl font-bold mb-4 text-gray-900">
          Complete IT Infrastructure & Support
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Get your business IT infrastructure up and running quickly. From cloud
          setup to ongoing support, we handle everything.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/signup">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/book-consultation">
            <Button variant="outline" size="lg">
              Book Consultation
            </Button>
          </Link>
        </div>
      </div>

      {/* Services */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Our IT Services</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "Cloud Infrastructure", desc: "AWS, Azure, GCP setup and management" },
            { name: "Google Workspace", desc: "Complete Google Workspace setup" },
            { name: "Microsoft 365", desc: "Microsoft 365 deployment and configuration" },
            { name: "Cybersecurity", desc: "Security audits, firewalls, and protection" },
            { name: "VPN Setup", desc: "Secure VPN configuration for remote work" },
            { name: "Backup Solutions", desc: "Automated backup and disaster recovery" },
            { name: "Monitoring", desc: "24/7 system monitoring and alerts" },
            { name: "Support", desc: "Ongoing IT support and maintenance" },
          ].map((service, idx) => (
            <Card key={idx}>
              <CardHeader>
                <CardTitle className="text-lg">{service.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">{service.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <Card>
          <CardHeader>
            <Cloud className="h-10 w-10 text-primary-600 mb-4" />
            <CardTitle>Cloud Setup</CardTitle>
            <CardDescription>
              Get your cloud infrastructure configured quickly
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Cloud provider selection guidance</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Infrastructure design and setup</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Cost optimization</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Shield className="h-10 w-10 text-primary-600 mb-4" />
            <CardTitle>Security & Compliance</CardTitle>
            <CardDescription>Enterprise-grade security</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Security audits and assessments</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Firewall and intrusion detection</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Compliance with regulations</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Server className="h-10 w-10 text-primary-600 mb-4" />
            <CardTitle>Infrastructure Management</CardTitle>
            <CardDescription>Ongoing support and maintenance</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              We handle all aspects of your IT infrastructure including updates,
              patches, monitoring, and troubleshooting. Focus on your business
              while we keep your systems running smoothly.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Headphones className="h-10 w-10 text-primary-600 mb-4" />
            <CardTitle>24/7 Support</CardTitle>
            <CardDescription>Always available when you need us</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>24/7 monitoring and alerts</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Rapid response to issues</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Dedicated support team</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* CTA */}
      <div className="text-center bg-primary-50 rounded-lg p-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Set Up Your IT Infrastructure?</h2>
        <p className="text-lg text-gray-600 mb-6">
          Get your business IT systems up and running in days, not weeks.
        </p>
        <Link href="/signup">
          <Button size="lg">Get Started</Button>
        </Link>
      </div>
    </div>
  );
}

