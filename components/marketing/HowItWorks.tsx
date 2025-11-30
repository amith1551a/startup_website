import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const steps = [
  {
    title: "Sign Up & Choose Your Package",
    description:
      "Create your account in minutes and select the package that fits your needs. No credit card required to get started.",
  },
  {
    title: "Complete Your Application",
    description:
      "Our guided process makes it easy. Upload documents, fill out forms, and track your progress in real-time.",
  },
  {
    title: "Launch Your Business",
    description:
      "We handle all the paperwork, approvals, and setup. You focus on building your business while we ensure compliance.",
  },
];

export function HowItWorks() {
  return (
    <section className="relative py-20 bg-gradient-to-br from-blue-50 via-sky-50 to-primary-50 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/30 via-transparent to-sky-100/20"></div>
        
        {/* Animated circles */}
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-blue-200/20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-sky-200/20 blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 right-1/4 h-48 w-48 rounded-full bg-primary-200/15 blur-2xl animate-pulse" style={{ animationDelay: "0.5s" }}></div>
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        ></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">
            Three simple steps to launch your US business
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            return (
              <Card key={index} className="relative bg-white/80 backdrop-blur-sm border-blue-100 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                <CardHeader>
                  <CardTitle className="text-2xl text-gray-900">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-gray-700">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

