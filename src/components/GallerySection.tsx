import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Work' },
    { id: 'family', name: 'Family Photos' },
    { id: 'artwork', name: 'Artwork' },
    { id: 'corporate', name: 'Corporate' },
    { id: 'wedding', name: 'Weddings' }
  ];

  const galleryItems = [
    {
      id: 1,
      category: 'family',
      title: 'Family Portrait',
      description: 'Classic oak frame with cream matting',
      image: 'https://images.unsplash.com/photo-1637909499581-4c18998ba05c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWN0dXJlJTIwZnJhbWUlMjBhcnR3b3JrJTIwd2FsbHxlbnwxfHx8fDE3NTY5NjU1NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 2,
      category: 'artwork',
      title: 'Abstract Art',
      description: 'Modern black frame with museum glass',
      image: 'https://images.unsplash.com/photo-1614447413359-5f87a652a269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGdhbGxlcnklMjB3YWxsJTIwZnJhbWVzfGVufDF8fHx8MTc1Njk2NTU1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 3,
      category: 'corporate',
      title: 'Office Gallery Wall',
      description: 'Coordinated frames for professional spaces',
      image: 'https://images.unsplash.com/photo-1600447766334-36a93f35a21d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBzdHVkaW8lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU2ODkyNDQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 4,
      category: 'wedding',
      title: 'Wedding Collection',
      description: 'Elegant white frames with gold accents',
      image: 'https://images.unsplash.com/photo-1610565463065-62a684aea256?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBwaWN0dXJlJTIwZnJhbWluZ3xlbnwxfHx8fDE3NTY5NjU1NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 5,
      category: 'family',
      title: 'Kids Artwork',
      description: 'Colorful frames for children\'s creations',
      image: 'https://images.unsplash.com/photo-1637909499581-4c18998ba05c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWN0dXJlJTIwZnJhbWUlMjBhcnR3b3JrJTIwd2FsbHxlbnwxfHx8fDE3NTY5NjU1NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 6,
      category: 'artwork',
      title: 'Photography Collection',
      description: 'Minimalist frames for photo series',
      image: 'https://images.unsplash.com/photo-1614447413359-5f87a652a269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG90byUyMGdhbGxlcnklMjB3YWxsJTIwZnJhbWVzfGVufDF8fHx8MTc1Njk2NTU1NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-20 px-4 bg-white">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl mb-6">Our Work Gallery</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of custom framing projects. From family photos to fine art, 
            see how we bring our customers' visions to life.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className="rounded-full"
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredItems.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-xl shadow-lg">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm opacity-90">{item.description}</p>
                    <Badge variant="secondary" className="mt-2 text-xs">
                      {categories.find(cat => cat.id === item.category)?.name}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Customer testimonial */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="text-4xl text-primary mb-6">"</div>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              WeFraming transformed our family photos into beautiful art pieces. The quality is exceptional, 
              and the customer service was outstanding. I couldn't be happier with the results!
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
              <div>
                <div className="font-semibold">Sarah Johnson</div>
                <div className="text-sm text-gray-600">Verified Customer</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}