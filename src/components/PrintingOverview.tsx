import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, Star, Check, Upload, Palette, Truck } from 'lucide-react';
import ServiceSelectionModal from './ServiceSelectionModal';
import exampleImage from 'figma:asset/141f9fd616400f81f55f2814bfbc70aa06b69c23.png';

export default function PrintingOverview() {
  const [showServiceModal, setShowServiceModal] = useState(false);

  const handleServiceSelect = (service: string) => {
    console.log('Selected service:', service);
    setShowServiceModal(false);
    // Here you would navigate to the next step or handle the service selection
    alert(`You selected: ${service.replace('-', ' ').toUpperCase()}`);
  };

  const features = [
    {
      icon: <Upload className="w-6 h-6" />,
      title: "Easy Upload",
      description: "Drag & drop your images or browse from your device"
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "100+ Options",
      description: "Choose from extensive collection of frames and finishes"
    },
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Fast Delivery",
      description: "Professional quality delivered in 48-72 hours"
    }
  ];

  const printOptions = [
    {
      title: "Standard Prints",
      description: "High-quality photo prints on premium paper",
      sizes: ["4x6", "5x7", "8x10", "11x14"],
      price: "From $12"
    },
    {
      title: "Large Format",
      description: "Professional prints for bigger impact",
      sizes: ["16x20", "20x24", "24x36"],
      price: "From $45"
    },
    {
      title: "Canvas Prints",
      description: "Gallery-wrapped canvas ready to hang",
      sizes: ["12x16", "16x20", "20x30"],
      price: "From $65"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-20 px-4 overflow-hidden">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-orange-100 text-orange-800 px-3 py-1">
                    Professional Printing
                  </Badge>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <span className="text-gray-600 text-sm">4.9/5 from 2,500+ reviews</span>
                </div>
                
                <h1 className="text-5xl lg:text-7xl leading-tight tracking-tight">
                  FRAME OUT<br />
                  <span className="text-orange-500">YOUR STYLE</span>
                </h1>
                
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  All of our wood frames are 100% natural and made in USA.
                  Transform your photos into stunning wall art with professional printing and custom framing.
                </p>
              </div>

              <div className="space-y-6">
                <Button 
                  size="lg" 
                  className="bg-gray-900 hover:bg-gray-800 text-white px-12 py-4 text-lg rounded-none"
                  onClick={() => setShowServiceModal(true)}
                >
                  START NOW
                  <ArrowRight className="ml-3" size={20} />
                </Button>

                <div className="grid grid-cols-3 gap-8">
                  {features.map((feature, index) => (
                    <div key={index} className="text-center">
                      <div className="bg-orange-100 text-orange-600 p-3 rounded-full w-fit mx-auto mb-3">
                        {feature.icon}
                      </div>
                      <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                      <p className="text-xs text-gray-600">{feature.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative">
                <ImageWithFallback
                  src={exampleImage}
                  alt="Framed artwork display"
                  className="w-full h-[600px] object-cover rounded-lg shadow-2xl"
                />
                
                {/* Floating quality badge */}
                <div className="absolute top-6 left-6 bg-white rounded-lg shadow-lg p-4 max-w-xs">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Museum Quality</div>
                      <div className="text-xs text-gray-600">Archival materials</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Printing Service */}
            <Card className="text-center group hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-blue-100 text-blue-600 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <Upload className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">PRINTING</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  We print on our choice of papers from our curated papers selection, 
                  based on your artwork and intended function.
                </p>
                <Button variant="outline" className="group-hover:bg-blue-50 group-hover:border-blue-200">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            {/* Framing Service */}
            <Card className="text-center group hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-orange-100 text-orange-600 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <Palette className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">FRAMING</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  All of our wood frames are 100% solid wood, made in USA, 
                  and finished with a protective coating.
                </p>
                <Button variant="outline" className="group-hover:bg-orange-50 group-hover:border-orange-200">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            {/* Canvas Service */}
            <Card className="text-center group hover:shadow-lg transition-shadow">
              <CardContent className="p-8">
                <div className="bg-green-100 text-green-600 p-4 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <Truck className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-4">CANVAS</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  High-quality canvas printing for artwork and photos, 
                  gallery-wrapped and ready to hang.
                </p>
                <Button variant="outline" className="group-hover:bg-green-50 group-hover:border-green-200">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Print Options Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl mb-6">Choose Your Print Size</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Professional quality prints available in various sizes to fit your space perfectly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {printOptions.map((option, index) => (
              <Card key={index} className="border-2 hover:border-orange-300 transition-colors">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-4">{option.title}</h3>
                  <p className="text-gray-600 mb-6">{option.description}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="text-sm font-medium text-gray-700">Available Sizes:</div>
                    <div className="flex flex-wrap gap-2">
                      {option.sizes.map((size, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-gray-100">
                          {size}"
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-500">{option.price}</span>
                    <Button 
                      onClick={() => setShowServiceModal(true)}
                      className="bg-orange-500 hover:bg-orange-600"
                    >
                      Select
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button 
              size="lg" 
              onClick={() => setShowServiceModal(true)}
              className="bg-gray-900 hover:bg-gray-800 text-white px-12 py-4 text-lg"
            >
              Get Started with Your Project
              <ArrowRight className="ml-3" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* Service Selection Modal */}
      <ServiceSelectionModal
        isOpen={showServiceModal}
        onClose={() => setShowServiceModal(false)}
        onSelect={handleServiceSelect}
      />
    </div>
  );
}