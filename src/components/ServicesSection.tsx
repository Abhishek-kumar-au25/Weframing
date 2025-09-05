import { ImageWithFallback } from './figma/ImageWithFallback';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Frame, Image, Palette, Package } from 'lucide-react';

interface ServicesSectionProps {
  onNavigate?: (page: string) => void;
}

export default function ServicesSection({ onNavigate }: ServicesSectionProps) {
  const services = [
    {
      icon: <Frame className="w-8 h-8" />,
      title: "Custom Picture Framing",
      description: "Professional framing for photos, artwork, and documents with premium materials and expert craftsmanship.",
      features: ["100+ frame styles", "Museum-quality matting", "UV protection glass", "Custom sizing"]
    },
    {
      icon: <Image className="w-8 h-8" />,
      title: "Photo Printing & Mounting",
      description: "High-quality photo printing on premium papers with professional mounting options.",
      features: ["Multiple paper types", "Canvas printing", "Metal prints", "Acrylic mounting"]
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Art Reproduction",
      description: "Create stunning reproductions of your original artwork with color-matched printing.",
      features: ["Color matching", "Archival inks", "Multiple sizes", "Fine art papers"]
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Complete Solutions",
      description: "End-to-end service from consultation to installation with white-glove delivery.",
      features: ["Design consultation", "Installation service", "Bulk orders", "Corporate solutions"]
    }
  ];

  return (
    <section id="services" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl mb-6">Our Framing Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From simple photo frames to complex custom artwork, we provide professional framing 
            services that preserve and enhance your most treasured pieces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-2 hover:border-primary/50 transition-colors cursor-pointer group"
              onClick={() => {
                if (service.title === "Custom Picture Framing" && onNavigate) {
                  onNavigate('printing');
                }
              }}
            >
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    {service.icon}
                  </div>
                  <div className="space-y-4 flex-1">
                    <h3 className="text-xl group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-gray-600">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    {service.title === "Custom Picture Framing" && (
                      <Button 
                        className="mt-4" 
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigate && onNavigate('printing');
                        }}
                      >
                        View Printing Services
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Image showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <h3 className="text-2xl">Professional Results, Every Time</h3>
            <p className="text-gray-600">
              Our experienced team uses only the finest materials and proven techniques to ensure 
              your framed pieces look stunning and last for generations.
            </p>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-semibold">Premium Materials</div>
                <div className="text-gray-600">Acid-free, archival quality</div>
              </div>
              <div>
                <div className="font-semibold">Expert Craftsmanship</div>
                <div className="text-gray-600">20+ years experience</div>
              </div>
              <div>
                <div className="font-semibold">Fast Turnaround</div>
                <div className="text-gray-600">Most orders in 48-72 hours</div>
              </div>
              <div>
                <div className="font-semibold">Satisfaction Guarantee</div>
                <div className="text-gray-600">100% money back</div>
              </div>
            </div>
          </div>
          <div className="rounded-xl overflow-hidden shadow-lg">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1610565463065-62a684aea256?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBwaWN0dXJlJTIwZnJhbWluZ3xlbnwxfHx8fDE3NTY5NjU1NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Custom framing workspace"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}