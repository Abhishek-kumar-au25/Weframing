import { Button } from './ui/button';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Check } from 'lucide-react';

export default function PricingSection() {
  const plans = [
    {
      name: "Essential",
      price: "$29",
      description: "Perfect for standard photos and simple framing needs",
      popular: false,
      features: [
        "Standard photo printing",
        "Basic frame selection (20+ options)",
        "Single mat option",
        "Standard glass",
        "48-72 hour turnaround",
        "Email support"
      ],
      sizes: "Up to 11x14 inches"
    },
    {
      name: "Premium",
      price: "$59",
      description: "Most popular choice for custom framing projects",
      popular: true,
      features: [
        "Premium photo printing",
        "Extended frame selection (60+ options)",
        "Double mat options",
        "UV protection glass",
        "24-48 hour turnaround",
        "Priority support",
        "Free design consultation"
      ],
      sizes: "Up to 16x20 inches"
    },
    {
      name: "Professional",
      price: "$99",
      description: "Museum-quality framing for artwork and collectibles",
      popular: false,
      features: [
        "Archival photo printing",
        "Premium frame collection (100+ options)",
        "Custom mat cutting",
        "Museum-grade glass",
        "Expert color matching",
        "24 hour turnaround",
        "Dedicated support",
        "Free pickup & delivery",
        "Installation service"
      ],
      sizes: "Up to 24x36 inches"
    }
  ];

  return (
    <section id="pricing" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl mb-6">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan for your framing needs. All plans include professional 
            craftsmanship and our satisfaction guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <Card key={index} className={`relative ${plan.popular ? 'border-2 border-primary shadow-xl' : 'border-2'}`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-6">
                <h3 className="text-2xl mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-primary mb-2">
                  {plan.price}
                  <span className="text-lg font-normal text-gray-600">/frame</span>
                </div>
                <p className="text-gray-600">{plan.description}</p>
                <div className="text-sm text-gray-500 mt-2">{plan.sizes}</div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : ''}`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  Choose {plan.name}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional pricing info */}
        <div className="bg-white rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl mb-4">Custom Sizes & Bulk Orders</h3>
              <p className="text-gray-600 mb-6">
                Need larger sizes or placing a bulk order? We offer custom pricing for:
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Frames larger than 24x36 inches
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Orders of 10+ frames
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Corporate and institutional clients
                </li>
                <li className="flex items-center">
                  <Check className="w-4 h-4 text-green-500 mr-2" />
                  Gallery and exhibition framing
                </li>
              </ul>
            </div>
            <div className="text-center md:text-right">
              <div className="mb-4">
                <div className="text-3xl font-bold text-primary">Get Quote</div>
                <div className="text-gray-600">Custom pricing available</div>
              </div>
              <Button size="lg">
                Contact for Quote
              </Button>
            </div>
          </div>
        </div>

        {/* Money back guarantee */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center bg-green-50 text-green-800 px-6 py-3 rounded-full">
            <Check className="w-5 h-5 mr-2" />
            30-day money-back guarantee on all orders
          </div>
        </div>
      </div>
    </section>
  );
}