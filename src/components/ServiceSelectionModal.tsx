import { X, Frame, Image, Palette } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

interface ServiceSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (service: string) => void;
}

export default function ServiceSelectionModal({ isOpen, onClose, onSelect }: ServiceSelectionModalProps) {
  if (!isOpen) return null;

  const services = [
    {
      id: 'printing-framing',
      title: 'Printing + Framing',
      description: 'Complete solution with professional printing and custom framing',
      icon: <Frame className="w-8 h-8" />,
      color: 'from-blue-500 to-blue-600',
      features: ['High-quality printing', 'Custom frame selection', 'Professional mounting']
    },
    {
      id: 'canvas-only',
      title: 'Canvas Only',
      description: 'Premium canvas prints ready to hang',
      icon: <Palette className="w-8 h-8" />,
      color: 'from-orange-500 to-orange-600',
      features: ['Gallery-wrap canvas', 'Various sizes', 'Ready to hang']
    },
    {
      id: 'framing-only',
      title: 'Framing Only',
      description: 'Professional framing for your existing prints',
      icon: <Image className="w-8 h-8" />,
      color: 'from-green-500 to-green-600',
      features: ['100+ frame options', 'Custom matting', 'UV protection glass']
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold">Choose Your Service</h2>
              <p className="text-gray-600 mt-1">Select the option that best fits your needs</p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card 
                key={service.id} 
                className="group cursor-pointer border-2 hover:border-gray-300 transition-all duration-300 hover:shadow-lg"
                onClick={() => onSelect(service.id)}
              >
                <CardContent className="p-6 text-center">
                  {/* Icon with gradient background */}
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${service.color} text-white mb-6 group-hover:scale-105 transition-transform`}>
                    {service.icon}
                  </div>

                  {/* Title and description */}
                  <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                  {/* Features list */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center justify-center text-sm">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color} mr-2`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Select button */}
                  <Button 
                    className={`w-full bg-gradient-to-r ${service.color} hover:opacity-90 transition-opacity`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect(service.id);
                    }}
                  >
                    Select This Service
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional info */}
          <div className="mt-8 p-6 bg-gray-50 rounded-xl text-center">
            <h4 className="font-semibold mb-2">Need Help Choosing?</h4>
            <p className="text-gray-600 text-sm mb-4">
              Not sure which service is right for you? Our experts are here to help!
            </p>
            <Button variant="outline" size="sm">
              Chat with Expert
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}