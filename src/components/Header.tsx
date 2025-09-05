import { useState } from 'react';
import { Menu, X, Phone, User, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'PRINTING', id: 'printing' },
    { name: 'FRAMING', id: 'framing' },
    { name: 'CANVAS', id: 'canvas' },
    { name: 'ARCHIVE', id: 'archive' },
    { name: 'GIFTCARD', id: 'giftcard' },
    { name: 'FAQ', id: 'faq' }
  ];

  return (
    <header className="bg-gray-900 text-white sticky top-0 z-50">
      {/* Top banner */}
      <div className="bg-gray-800 text-center py-2 text-sm">
        📦 Free shipping on up to 60% of freight in the U.S.A.
      </div>
      
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="text-2xl mr-2">W</div>
            <div>
              <div className="text-sm font-light">WeFraming</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm tracking-wide hover:text-gray-300 transition-colors ${
                  currentPage === item.id ? 'text-white border-b border-white' : 'text-gray-300'
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* Right side icons */}
          <div className="hidden md:flex items-center space-x-4">
            <Phone className="w-5 h-5 text-gray-300 hover:text-white cursor-pointer" />
            <User className="w-5 h-5 text-gray-300 hover:text-white cursor-pointer" />
            <ShoppingCart className="w-5 h-5 text-gray-300 hover:text-white cursor-pointer" />
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-gray-800">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`text-left text-sm tracking-wide hover:text-gray-300 transition-colors ${
                    currentPage === item.id ? 'text-white' : 'text-gray-300'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <div className="flex items-center space-x-4 pt-4 border-t border-gray-800">
                <Phone className="w-5 h-5 text-gray-300" />
                <User className="w-5 h-5 text-gray-300" />
                <ShoppingCart className="w-5 h-5 text-gray-300" />
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}