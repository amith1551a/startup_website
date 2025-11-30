import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Founder, TechStart Inc.",
    location: "Singapore",
    content:
      "The platform made forming my Delaware C-Corp incredibly smooth. The team guided me through every step, and I had my EIN within days. Highly recommend!",
    rating: 5,
  },
  {
    name: "Miguel Rodriguez",
    role: "CEO, Global Solutions LLC",
    location: "Mexico",
    content:
      "As an international entrepreneur, navigating US business formation seemed daunting. This platform simplified everything. The immigration support was also top-notch.",
    rating: 5,
  },
  {
    name: "Priya Patel",
    role: "Co-Founder, Innovation Labs",
    location: "India",
    content:
      "The IT support team set up our entire cloud infrastructure. We went from zero to fully operational in just two weeks. The ongoing support is excellent.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by Entrepreneurs Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See what our clients have to say about their experience
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

