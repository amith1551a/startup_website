import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Check, Plane, FileText, Users, Calendar } from "lucide-react";

export const metadata: Metadata = {
  title: "US Immigration & Visa Services | Business Platform",
  description: "Expert immigration and visa services for entrepreneurs. H-1B, L-1, E-2, O-1, and other visa types. Professional guidance through the entire process.",
  openGraph: {
    title: "US Immigration & Visa Services | Business Platform",
    description: "Expert immigration and visa services for entrepreneurs.",
    type: "website",
  },
};

export default function ImmigrationPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <Badge className="mb-4">Immigration Services</Badge>
        <h1 className="text-5xl font-bold mb-4 text-gray-900">
          Expert Visa & Immigration Support
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Navigate the US immigration process with confidence. Our experienced
          attorneys guide you through every step of your visa application.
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

      {/* Visa Types */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold text-center mb-8">Visa Types We Support</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { name: "E-2 Treaty Investor", desc: "For investors from treaty countries" },
            { name: "L-1 Intracompany Transfer", desc: "For executives and managers" },
            { name: "O-1 Extraordinary Ability", desc: "For individuals with extraordinary ability" },
            { name: "EB-5 Investor Visa", desc: "For investors making significant investments" },
            { name: "H-1B Specialty Occupation", desc: "For workers in specialty occupations" },
            { name: "Green Card", desc: "Permanent residency applications" },
          ].map((visa, idx) => (
            <Card key={idx}>
              <CardHeader>
                <CardTitle className="text-lg">{visa.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">{visa.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <Card>
          <CardHeader>
            <Plane className="h-10 w-10 text-primary-600 mb-4" />
            <CardTitle>Eligibility Assessment</CardTitle>
            <CardDescription>
              Determine the best visa option for your situation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Free initial consultation</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Comprehensive eligibility review</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Personalized recommendations</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <FileText className="h-10 w-10 text-primary-600 mb-4" />
            <CardTitle>Document Preparation</CardTitle>
            <CardDescription>Complete application support</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Form preparation and filing</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Document checklist and review</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Translation services (if needed)</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Users className="h-10 w-10 text-primary-600 mb-4" />
            <CardTitle>Attorney Support</CardTitle>
            <CardDescription>Direct access to experienced attorneys</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Work directly with licensed immigration attorneys who specialize in
              entrepreneur and investor visas. Get answers to your questions and
              guidance throughout the process.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <Calendar className="h-10 w-10 text-primary-600 mb-4" />
            <CardTitle>Timeline Tracking</CardTitle>
            <CardDescription>Stay informed every step of the way</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Real-time case status updates</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Deadline reminders</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="h-5 w-5 text-primary-600" />
                <span>Interview preparation</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* CTA */}
      <div className="text-center bg-primary-50 rounded-lg p-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Your Visa Application?</h2>
        <p className="text-lg text-gray-600 mb-6">
          Book a free consultation to discuss your immigration options.
        </p>
        <Link href="/book-consultation">
          <Button size="lg">Book Free Consultation</Button>
        </Link>
      </div>
    </div>
  );
}

