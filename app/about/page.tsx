import { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { Building2, Users, Target, Award } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | Business Platform",
  description: "Learn about Business Platform - helping international entrepreneurs launch successful US businesses with comprehensive services.",
  openGraph: {
    title: "About Us | Business Platform",
    description: "Learn about Business Platform and our mission.",
    type: "website",
  },
};

const values = [
  {
    icon: Building2,
    title: "Expertise",
    description:
      "Years of experience helping international entrepreneurs launch successful US businesses.",
  },
  {
    icon: Users,
    title: "Dedicated Support",
    description:
      "Our team is committed to your success, providing personalized guidance every step of the way.",
  },
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "We focus on delivering real results that help your business grow and succeed.",
  },
  {
    icon: Award,
    title: "Trusted Partner",
    description:
      "Trusted by thousands of entrepreneurs worldwide to handle their most important business needs.",
  },
];

const stats = [
  { number: "10,000+", label: "Businesses Formed" },
  { number: "98%", label: "Success Rate" },
  { number: "50+", label: "Countries Served" },
  { number: "24/7", label: "Support Available" },
];

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-4 text-gray-900">About Us</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We're on a mission to make US business formation accessible to
          entrepreneurs worldwide. Our platform combines technology with expert
          support to simplify the complex process of launching a US business.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-4xl font-bold text-primary-600 mb-2">
              {stat.number}
            </div>
            <div className="text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Our Story */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold mb-6 text-center">Our Story</h2>
        <div className="max-w-4xl mx-auto space-y-4 text-gray-600">
          <p>
            Founded with a vision to democratize access to US business
            formation, we recognized that international entrepreneurs face
            unique challenges when trying to establish a presence in the United
            States. The process can be overwhelming, with complex regulations,
            paperwork, and requirements that vary by state.
          </p>
          <p>
            We built our platform to simplify this process, combining
            cutting-edge technology with expert guidance from experienced
            attorneys, accountants, and IT professionals. Today, we've helped
            thousands of entrepreneurs from over 50 countries successfully
            launch their US businesses.
          </p>
          <p>
            Our commitment is to provide not just a service, but a partnership
            that supports your business journey from formation through growth
            and beyond.
          </p>
        </div>
      </div>

      {/* Our Values */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold mb-12 text-center">Our Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Team Section */}
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-6">Our Team</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
          Our team consists of experienced attorneys, certified public
          accountants, IT professionals, and business consultants who are
          dedicated to helping you succeed. We combine deep expertise with a
          passion for making business formation accessible to everyone.
        </p>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Whether you're forming your first company or expanding your business
          to the US, our team is here to guide you through every step of the
          process.
        </p>
      </div>
    </div>
  );
}

