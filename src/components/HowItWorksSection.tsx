import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Upload, Palette, Truck, ArrowRight } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      icon: <Upload className="w-8 h-8" />,
      title: "Upload Your Image",
      description: "Simply upload your photo or artwork through our secure platform. We accept all major file formats.",
      details: ["Drag & drop upload", "Multiple file support", "Secure cloud storage", "Auto size detection"]
    },
    {
      number: "02", 
      icon: <Palette className="w-8 h-8" />,
      title: "Customize Your Frame",
      description: "Choose from over 100 frame styles, mat colors, and glass options to create the perfect look.",
      details: ["100+ frame styles", "Custom mat cutting", "UV protection options", "Real-time preview"]
    },
    {
      number: "03",
      icon: <Truck className="w-8 h-8" />,
      title: "We Frame & Deliver",
      description: "Our experts professionally frame your piece and deliver it safely to your door in 48-72 hours.",
      details: ["Expert craftsmanship", "Quality inspection", "Secure packaging", "Fast delivery"]
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl mb-6">How It Works</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Getting your memories professionally framed is simple with our streamlined process. 
            From upload to delivery in just a few easy steps.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="h-full border-2 hover:border-primary/50 transition-colors">
                <CardContent className="p-8 text-center">
                  <div className="relative mb-6">
                    <div className="bg-primary/10 text-primary p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
                      {step.icon}
                    </div>
                    <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                      {step.number}
                    </div>
                  </div>
                  
                  <h3 className="text-xl mb-4">{step.title}</h3>
                  <p className="text-gray-600 mb-6">{step.description}</p>
                  
                  <ul className="space-y-2 text-sm">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center justify-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              
              {/* Arrow connector for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-8 h-8 text-primary" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 text-center shadow-lg">
          <h3 className="text-2xl lg:text-3xl mb-4">Ready to Get Started?</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us with their precious memories. 
            Start your custom framing project today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8">
              Upload Your Image
              <Upload className="ml-2" size={20} />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8">
              Get Free Quote
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}