import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion, AnimatePresence } from 'motion/react';

import { 
  Upload, 
  Camera, 
  Sparkles, 
  Eye, 
  ShoppingCart, 
  Plus,
  Minus,
  Menu,
  X,
  Move,
  RotateCcw,
  Zap,
  Star,
  Heart,
  Award,
  Phone,
  Mail,
  User,
  RotateCw
} from 'lucide-react';

export default function PrintingCustomizer() {
  const exampleImage = "https://images.unsplash.com/photo-1568752613629-05e66fc422e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbnRlcmlvciUyMHdhbGwlMjBnYWxsZXJ5fGVufDF8fHx8MTc1Njk2ODgzOHww&ixlib=rb-4.1.0&q=80&w=1080";
  
  const [selectedImage, setSelectedImage] = useState(exampleImage);
  const [selectedFrame, setSelectedFrame] = useState('maple');
  const [artWidth, setArtWidth] = useState(8);
  const [artHeight, setArtHeight] = useState(8);
  const [frameOption, setFrameOption] = useState('STANDARD');
  const [frameStyle, setFrameStyle] = useState('maple');
  const [faceWidth, setFaceWidth] = useState('1"');
  const [frameDepth, setFrameDepth] = useState('3/4"');
  const [glassOption, setGlassOption] = useState('UV PLEXI');
  const [mattingOption, setMattingOption] = useState('ACID FREE 4PLY MAT');
  const [mountingType, setMountingType] = useState('DRY MOUNT');
  const [mattingSize, setMattingSize] = useState('2"');
  const [mattingColor, setMattingColor] = useState('WHITE');
  const [accentMattingSize, setAccentMattingSize] = useState('1/8"');
  const [selectedWallTexture, setSelectedWallTexture] = useState(null);
  const [framePosition, setFramePosition] = useState({ x: 50, y: 50 });
  const [frameRotation, setFrameRotation] = useState(0);
  const [showAR, setShowAR] = useState(false);
  const [aiAnalysisKey, setAiAnalysisKey] = useState(0);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const wallInputRef = useRef<HTMLInputElement>(null);

  const frames = {
    // Wood Frames with realistic textures
    'maple': { 
      name: 'Maple', 
      color: '#DEB887', 
      category: 'Wood',
      texture: 'repeating-linear-gradient(90deg, #DEB887 0px, #d4aa7a 2px, #e8c49a 4px, #DEB887 6px)',
      basePrice: 45
    },
    'oak': { 
      name: 'Oak', 
      color: '#D2B48C', 
      category: 'Wood',
      texture: 'repeating-linear-gradient(90deg, #D2B48C 0px, #c8a878 2px, #dcc090 4px, #D2B48C 6px)',
      basePrice: 42
    },
    'walnut': { 
      name: 'Walnut', 
      color: '#5D4037', 
      category: 'Wood',
      texture: 'repeating-linear-gradient(90deg, #5D4037 0px, #4a2c20 2px, #6d4c40 4px, #5D4037 6px)',
      basePrice: 58
    },
    'cherry': { 
      name: 'Cherry', 
      color: '#8B4513', 
      category: 'Wood',
      texture: 'repeating-linear-gradient(90deg, #8B4513 0px, #7A3A10 2px, #9C500D 4px, #8B4513 6px)',
      basePrice: 52
    },
    'mahogany': { 
      name: 'Mahogany', 
      color: '#C04000', 
      category: 'Wood',
      texture: 'repeating-linear-gradient(90deg, #C04000 0px, #a03600 2px, #d84a00 4px, #C04000 6px)',
      basePrice: 65
    },
    'pine': { 
      name: 'Pine', 
      color: '#F4E4BC', 
      category: 'Wood',
      texture: 'repeating-linear-gradient(90deg, #F4E4BC 0px, #ead8a8 2px, #f7eac4 4px, #F4E4BC 6px)',
      basePrice: 38
    },
    'ebony': { 
      name: 'Ebony', 
      color: '#2C1810', 
      category: 'Wood',
      texture: 'repeating-linear-gradient(90deg, #2C1810 0px, #1f0f08 2px, #392118 4px, #2C1810 6px)',
      basePrice: 85
    },
    'rosewood': { 
      name: 'Rosewood', 
      color: '#65000B', 
      category: 'Wood',
      texture: 'repeating-linear-gradient(90deg, #65000B 0px, #530009 2px, #770010 4px, #65000B 6px)',
      basePrice: 75
    },
    'bamboo': { 
      name: 'Bamboo', 
      color: '#E6D690', 
      category: 'Wood',
      texture: 'repeating-linear-gradient(90deg, #E6D690 0px, #dcc47c 2px, #f0e0a4 4px, #E6D690 6px)',
      basePrice: 48
    },
    'ash': { 
      name: 'Ash', 
      color: '#F5F5DC', 
      category: 'Wood',
      texture: 'repeating-linear-gradient(90deg, #F5F5DC 0px, #ebe9c8 2px, #faf8e0 4px, #F5F5DC 6px)',
      basePrice: 44
    },

    // Metal frames
    'silver': { 
      name: 'Silver', 
      color: '#C0C0C0', 
      category: 'Metal',
      texture: 'linear-gradient(135deg, #E8E8E8 0%, #C0C0C0 25%, #A8A8A8 50%, #C0C0C0 75%, #E8E8E8 100%)',
      basePrice: 72
    },
    'gold': { 
      name: 'Gold', 
      color: '#FFD700', 
      category: 'Metal',
      texture: 'linear-gradient(135deg, #FFF700 0%, #FFD700 25%, #E6C200 50%, #FFD700 75%, #FFF700 100%)',
      basePrice: 95
    },
    'copper': { 
      name: 'Copper', 
      color: '#B87333', 
      category: 'Metal',
      texture: 'linear-gradient(135deg, #D2841F 0%, #B87333 25%, #9E5F1F 50%, #B87333 75%, #D2841F 100%)',
      basePrice: 68
    },
    'bronze': { 
      name: 'Bronze', 
      color: '#CD7F32', 
      category: 'Metal',
      texture: 'linear-gradient(135deg, #E69542 0%, #CD7F32 25%, #B46B28 50%, #CD7F32 75%, #E69542 100%)',
      basePrice: 72
    },

    // Modern colors
    'black': { 
      name: 'Black', 
      color: '#000000', 
      category: 'Modern',
      texture: 'linear-gradient(45deg, #000000 0%, #1a1a1a 50%, #000000 100%)',
      basePrice: 35
    },
    'white': { 
      name: 'White', 
      color: '#FFFFFF', 
      category: 'Modern',
      texture: 'linear-gradient(45deg, #ffffff 0%, #f8f8f8 50%, #ffffff 100%)',
      basePrice: 35
    },
    'gray': { 
      name: 'Gray', 
      color: '#808080', 
      category: 'Modern',
      texture: 'linear-gradient(45deg, #808080 0%, #737373 50%, #808080 100%)',
      basePrice: 38
    },
    'navy': { 
      name: 'Navy', 
      color: '#000080', 
      category: 'Modern',
      texture: 'linear-gradient(45deg, #000080 0%, #0000a0 50%, #000080 100%)',
      basePrice: 42
    },
    'red': { 
      name: 'Red', 
      color: '#FF0000', 
      category: 'Modern',
      texture: 'linear-gradient(45deg, #FF0000 0%, #e60000 50%, #FF0000 100%)',
      basePrice: 45
    },
    'green': { 
      name: 'Green', 
      color: '#008000', 
      category: 'Modern',
      texture: 'linear-gradient(45deg, #008000 0%, #006600 50%, #008000 100%)',
      basePrice: 45
    },
    'blue': { 
      name: 'Blue', 
      color: '#0066CC', 
      category: 'Modern',
      texture: 'linear-gradient(45deg, #0066CC 0%, #0052a3 50%, #0066CC 100%)',
      basePrice: 45
    }
  };

  const mattingColors = [
    { name: 'White', color: '#FFFFFF', value: 'WHITE' },
    { name: 'Cream', color: '#F5F5DC', value: 'CREAM' },
    { name: 'Off White', color: '#FAF0E6', value: 'OFF_WHITE' },
    { name: 'Ivory', color: '#FFFFF0', value: 'IVORY' },
    { name: 'Light Gray', color: '#D3D3D3', value: 'LIGHT_GRAY' },
    { name: 'Medium Gray', color: '#A9A9A9', value: 'MEDIUM_GRAY' },
    { name: 'Charcoal', color: '#36454F', value: 'CHARCOAL' },
    { name: 'Black', color: '#000000', value: 'BLACK' },
    { name: 'Navy', color: '#000080', value: 'NAVY' },
    { name: 'Burgundy', color: '#800020', value: 'BURGUNDY' },
    { name: 'Forest Green', color: '#228B22', value: 'FOREST_GREEN' },
    { name: 'Tan', color: '#D2B48C', value: 'TAN' },
    { name: 'Beige', color: '#F5F5DC', value: 'BEIGE' },
    { name: 'Brown', color: '#8B4513', value: 'BROWN' },
    { name: 'Gold', color: '#FFD700', value: 'GOLD' },
    { name: 'Silver', color: '#C0C0C0', value: 'SILVER' },
    { name: 'Rose', color: '#FF69B4', value: 'ROSE' },
    { name: 'Peach', color: '#FFCBA4', value: 'PEACH' },
    { name: 'Yellow', color: '#FFFF00', value: 'YELLOW' },
    { name: 'Orange', color: '#FFA500', value: 'ORANGE' },
    { name: 'Red', color: '#FF0000', value: 'RED' },
    { name: 'Purple', color: '#800080', value: 'PURPLE' }
  ];

  const wallTextures = [
    {
      id: 'smooth-white',
      name: 'Smooth White',
      image: 'https://images.unsplash.com/photo-1721406639418-f58bf0db7e6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbW9vdGglMjB3aGl0ZSUyMHdhbGx8ZW58MXx8fHwxNzU2OTc5NTYxfDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 'concrete',
      name: 'Textured Concrete',
      image: 'https://images.unsplash.com/photo-1749031662840-a1635945f4aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGNvbmNyZXRlJTIwd2FsbCUyMHRleHR1cmV8ZW58MXx8fHwxNzU2OTc5NTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 'brick',
      name: 'Exposed Brick',
      image: 'https://images.unsplash.com/photo-1735469078541-d1cbe9194962?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmljayUyMHdhbGwlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTY5Nzk1NDl8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 'wood-panel',
      name: 'Wood Panel',
      image: 'https://images.unsplash.com/photo-1644924604597-373500f4cf28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kJTIwcGFuZWwlMjB3YWxsJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTY5Nzk1NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 'plaster',
      name: 'Textured Plaster',
      image: 'https://images.unsplash.com/photo-1673263404454-bdfb07050095?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0dXJlZCUyMHBsYXN0ZXIlMjB3YWxsfGVufDF8fHx8MTc1Njk3OTU1Nnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 'gallery',
      name: 'Gallery Wall',
      image: 'https://images.unsplash.com/photo-1593189094075-3dad030bfcab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWludGVkJTIwZHJ5d2FsbCUyMHRleHR1cmV8ZW58MXx8fHwxNzU2OTc5NTU5fDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  // AI Recommendations based on image analysis
  const generateAIRecommendations = (image: string) => {
    const allRecommendations = [
      {
        id: 1,
        title: "Classic Maple",
        description: "Natural wood complements warm tones",
        frame: 'maple',
        confidence: 92,
        reason: "Detected warm colors pair beautifully with maple",
        style: "Natural",
        icon: Heart,
        price: calculateFramePrice('maple')
      },
      {
        id: 2,
        title: "Rich Walnut", 
        description: "Dark wood creates elegant contrast",
        frame: 'walnut',
        confidence: 89,
        reason: "Deep wood tones enhance artwork depth",
        style: "Elegant",
        icon: Award,
        price: calculateFramePrice('walnut')
      },
      {
        id: 3,
        title: "Golden Oak",
        description: "Warm wood frame for inviting display", 
        frame: 'oak',
        confidence: 87,
        reason: "Oak provides classic warmth and charm",
        style: "Classic", 
        icon: Star,
        price: calculateFramePrice('oak')
      },
      {
        id: 4,
        title: "Antique Gold",
        description: "Metallic luxury for special artwork",
        frame: 'gold',
        confidence: 94,
        reason: "Gold frames add premium sophistication",
        style: "Luxury",
        icon: Award,
        price: calculateFramePrice('gold')
      },
      {
        id: 5,
        title: "Modern Black",
        description: "Contemporary frame for modern spaces",
        frame: 'black',
        confidence: 85,
        reason: "Black provides clean, modern aesthetic",
        style: "Modern",
        icon: Sparkles,
        price: calculateFramePrice('black')
      },
      {
        id: 6,
        title: "Brushed Silver",
        description: "Metallic accent adds brightness",
        frame: 'silver',
        confidence: 88,
        reason: "Silver enhances luminosity",
        style: "Bright",
        icon: Star,
        price: calculateFramePrice('silver')
      },
      {
        id: 7,
        title: "Deep Cherry",
        description: "Rich red wood for warm environments",
        frame: 'cherry',
        confidence: 91,
        reason: "Cherry wood adds warmth and richness",
        style: "Warm",
        icon: Heart,
        price: calculateFramePrice('cherry')
      },
      {
        id: 8,
        title: "Premium Mahogany",
        description: "Luxury wood for sophisticated display",
        frame: 'mahogany',
        confidence: 86,
        reason: "Mahogany provides premium appearance",
        style: "Premium",
        icon: Award,
        price: calculateFramePrice('mahogany')
      },
      {
        id: 9,
        title: "Natural Pine",
        description: "Light wood for bright, airy spaces",
        frame: 'pine',
        confidence: 84,
        reason: "Pine brings natural lightness to artwork",
        style: "Light",
        icon: Star,
        price: calculateFramePrice('pine')
      },
      {
        id: 10,
        title: "Sophisticated Ebony",
        description: "Ultra-dark wood for dramatic impact",
        frame: 'ebony',
        confidence: 90,
        reason: "Ebony creates striking contrast",
        style: "Dramatic",
        icon: Award,
        price: calculateFramePrice('ebony')
      },
      {
        id: 11,
        title: "Exotic Rosewood",
        description: "Rich grain pattern adds character",
        frame: 'rosewood',
        confidence: 88,
        reason: "Rosewood provides unique texture appeal",
        style: "Exotic",
        icon: Heart,
        price: calculateFramePrice('rosewood')
      },
      {
        id: 12,
        title: "Eco Bamboo",
        description: "Sustainable choice with warm appeal",
        frame: 'bamboo',
        confidence: 83,
        reason: "Bamboo offers eco-friendly elegance",
        style: "Eco",
        icon: Star,
        price: calculateFramePrice('bamboo')
      },
      {
        id: 13,
        title: "Refined Ash",
        description: "Subtle grain for understated elegance",
        frame: 'ash',
        confidence: 86,
        reason: "Ash provides refined, clean appearance",
        style: "Refined",
        icon: Sparkles,
        price: calculateFramePrice('ash')
      },
      {
        id: 14,
        title: "Warm Copper",
        description: "Metallic warmth with artistic flair",
        frame: 'copper',
        confidence: 87,
        reason: "Copper adds artistic metallic warmth",
        style: "Artistic",
        icon: Heart,
        price: calculateFramePrice('copper')
      },
      {
        id: 15,
        title: "Classic Bronze",
        description: "Traditional metallic with timeless appeal",
        frame: 'bronze',
        confidence: 85,
        reason: "Bronze offers traditional sophistication",
        style: "Timeless",
        icon: Award,
        price: calculateFramePrice('bronze')
      }
    ];

    return allRecommendations.sort(() => Math.random() - 0.5);
  };

  const calculateFramePrice = (frameKey: string) => {
    const frame = frames[frameKey];
    const sizeMultiplier = (artWidth * artHeight) / 64;
    const mattingCost = mattingOption !== 'NONE' ? 15 : 0;
    const glassCost = glassOption === 'UV PLEXI' ? 20 : 10;
    
    return Math.round((frame.basePrice * sizeMultiplier) + mattingCost + glassCost);
  };

  const aiRecommendations = generateAIRecommendations(selectedImage + aiAnalysisKey);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleWallUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newWall = {
          id: 'custom',
          name: 'Your Wall',
          image: e.target?.result as string
        };
        setSelectedWallTexture(newWall);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiRecommendationClick = (recommendation) => {
    setSelectedFrame(recommendation.frame);
  };

  const refreshAiRecommendations = () => {
    setAiAnalysisKey(prev => prev + 1);
  };

  const currentFrame = frames[selectedFrame as keyof typeof frames];
  
  const calculatePrice = () => {
    const basePrice = currentFrame.basePrice;
    const sizeMultiplier = (artWidth * artHeight) / 64;
    const mattingCost = mattingOption !== 'NONE' ? 15 : 0;
    const glassCost = glassOption === 'UV PLEXI' ? 20 : 10;
    
    return Math.round((basePrice * sizeMultiplier) + mattingCost + glassCost);
  };

  const price = calculatePrice();

  const getFrameDimensions = () => {
    const mattingWidth = mattingOption !== 'NONE' ? parseFloat(mattingSize.replace('"', '')) * 2 : 0;
    const faceWidthNum = parseFloat(faceWidth.replace('"', ''));
    
    return {
      width: artWidth + mattingWidth + (faceWidthNum * 2),
      height: artHeight + mattingWidth + (faceWidthNum * 2)
    };
  };

  const frameDimensions = getFrameDimensions();

  const getPreviewDimensions = () => {
    const aspectRatio = artWidth / artHeight;
    const maxSize = 420;
    
    let width = maxSize;
    let height = maxSize / aspectRatio;
    
    if (height > maxSize) {
      height = maxSize;
      width = height * aspectRatio;
    }
    
    return { width, height };
  };

  const previewDimensions = getPreviewDimensions();

  const getWallPreviewDimensions = () => {
    const aspectRatio = artWidth / artHeight;
    let width = 80;
    let height = 80 / aspectRatio;
    
    if (height > 100) {
      height = 100;
      width = height * aspectRatio;
    }
    
    return { width: Math.max(40, width), height: Math.max(30, height) };
  };

  const wallPreviewDimensions = getWallPreviewDimensions();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Enhanced Header */}
      <div className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <h1 className="text-2xl font-light tracking-widest text-gray-800">IFRAMING</h1>
              <nav className="hidden md:flex space-x-8">
                <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors text-sm font-medium tracking-wide">PRINTING</a>
                <a href="#" className="text-gray-800 border-b-2 border-gray-800 pb-1 text-sm font-medium tracking-wide">FRAMING</a>
                <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors text-sm font-medium tracking-wide">CANVAS</a>
                <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors text-sm font-medium tracking-wide">ARCHIVE</a>
                <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors text-sm font-medium tracking-wide">GIFT CARD</a>
                <a href="#" className="text-gray-500 hover:text-gray-800 transition-colors text-sm font-medium tracking-wide">FAQ</a>
              </nav>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="hover:bg-gray-100">
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-gray-100">
                <User className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="hover:bg-gray-100">
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden file inputs */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        className="hidden"
      />
      <input
        ref={wallInputRef}
        type="file"
        accept="image/*"
        onChange={handleWallUpload}
        className="hidden"
      />

      {/* Main Content */}
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Side - Preview */}
          <div className="lg:col-span-6 space-y-8">
            {/* Main Preview with hover rotation */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-16 flex items-center justify-center shadow-inner" style={{ minHeight: '550px' }}>
                <div 
                  className="relative shadow-2xl bg-white transform-gpu transition-transform duration-500 ease-in-out hover:rotate-y-45"
                  style={{
                    width: `${previewDimensions.width}px`,
                    height: `${previewDimensions.height}px`,
                    transform: `rotateY(${frameRotation}deg)`,
                    transformStyle: 'preserve-3d'
                  }}
                  onMouseEnter={() => setFrameRotation(45)}
                  onMouseLeave={() => setFrameRotation(0)}
                >
                  {/* Matting */}
                  {mattingOption !== 'NONE' && (
                    <div 
                      className="absolute inset-0 shadow-inner"
                      style={{
                        background: mattingColors.find(c => c.value === mattingColor)?.color || '#FFFFFF'
                      }}
                    />
                  )}
                  
                  {/* Frame */}
                  <div 
                    className="absolute inset-0 shadow-lg"
                    style={{
                      background: currentFrame.texture,
                      padding: `${parseFloat(faceWidth.replace('"', '')) * 10}px`,
                      borderRadius: '2px'
                    }}
                  >
                    {/* Inner matting area */}
                    <div 
                      className="w-full h-full relative shadow-inner"
                      style={{
                        background: mattingColors.find(c => c.value === mattingColor)?.color || '#FFFFFF',
                        padding: mattingOption !== 'NONE' ? `${parseFloat(mattingSize.replace('"', '')) * 10}px` : '0px'
                      }}
                    >
                      {/* Image */}
                      <div className="w-full h-full bg-black flex items-center justify-center overflow-hidden rounded-sm">
                        <ImageWithFallback
                          src={selectedImage}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Frame highlight effect */}
                  <div 
                    className="absolute inset-0 pointer-events-none rounded-sm"
                    style={{
                      background: 'linear-gradient(135deg, rgba(255,255,255,0.4) 0%, transparent 30%, rgba(0,0,0,0.1) 70%, rgba(255,255,255,0.2) 100%)',
                      boxShadow: 'inset 0 0 20px rgba(0,0,0,0.1)'
                    }}
                  />
                </div>
              </div>

              {/* 360 Degree Controls */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setFrameRotation(prev => prev - 15)}
                    className="w-8 h-8 p-0 rounded-full hover:bg-gray-100"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </Button>
                  <span className="text-xs font-medium text-gray-600">360° VIEW</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setFrameRotation(prev => prev + 15)}
                    className="w-8 h-8 p-0 rounded-full hover:bg-gray-100"
                  >
                    <RotateCw className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Thumbnail previews */}
            <div className="flex gap-4 justify-center">
              <div className="w-20 h-24 border-2 border-blue-500 rounded-lg overflow-hidden shadow-md">
                <ImageWithFallback
                  src={selectedImage}
                  alt="Thumbnail 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-20 h-24 border-2 border-gray-200 rounded-lg overflow-hidden shadow-sm hover:border-gray-300 transition-colors cursor-pointer">
                <ImageWithFallback
                  src={selectedImage}
                  alt="Thumbnail 2"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Wall Preview Section */}
            <Card className="p-6 bg-white shadow-lg border-0 rounded-xl">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-800">Wall Preview</h3>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => wallInputRef.current?.click()}
                      className="flex items-center gap-2 text-xs hover:bg-gray-50"
                    >
                      <Upload className="w-3 h-3" />
                      Upload Wall Photo
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setShowAR(!showAR)}
                      className="flex items-center gap-2 text-xs hover:bg-gray-50"
                    >
                      <Eye className="w-3 h-3" />
                      AR Preview
                    </Button>
                  </div>
                </div>

                {/* Wall Texture Selection - Smaller */}
                <div className="grid grid-cols-6 gap-2">
                  {wallTextures.map((texture) => (
                    <button
                      key={texture.id}
                      onClick={() => setSelectedWallTexture(texture)}
                      className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all hover:shadow-md ${
                        selectedWallTexture?.id === texture.id 
                          ? 'border-blue-500 ring-2 ring-blue-100 shadow-md' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      title={texture.name}
                    >
                      <ImageWithFallback
                        src={texture.image}
                        alt={texture.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    </button>
                  ))}
                </div>

                {/* Wall Preview Display */}
                <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden shadow-inner" style={{ height: '280px' }}>
                  {selectedWallTexture && (
                    <ImageWithFallback
                      src={selectedWallTexture.image}
                      alt="Wall texture"
                      className="w-full h-full object-cover"
                    />
                  )}
                  
                  {/* Frame on wall */}
                  <div
                    className="absolute cursor-move hover:shadow-2xl transition-all"
                    style={{
                      left: `${framePosition.x}%`,
                      top: `${framePosition.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <div 
                      className="relative shadow-xl"
                      style={{
                        width: `${wallPreviewDimensions.width}px`,
                        height: `${wallPreviewDimensions.height}px`,
                        background: currentFrame.texture,
                        padding: `${parseFloat(faceWidth.replace('"', '')) * 2}px`,
                        borderRadius: '1px'
                      }}
                    >
                      <div 
                        className="w-full h-full relative"
                        style={{
                          background: mattingColors.find(c => c.value === mattingColor)?.color || '#FFFFFF',
                          padding: mattingOption !== 'NONE' ? `${parseFloat(mattingSize.replace('"', '')) * 2}px` : '0px'
                        }}
                      >
                        <ImageWithFallback
                          src={selectedImage}
                          alt="Wall preview"
                          className="w-full h-full object-cover rounded-sm"
                        />
                      </div>
                      
                      {/* Frame shadow and highlight */}
                      <div 
                        className="absolute inset-0 pointer-events-none rounded-sm"
                        style={{
                          background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)',
                          boxShadow: 'inset 0 0 10px rgba(0,0,0,0.1)'
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Dimensions and Cart */}
            <div className="space-y-6">
              <div className="text-center bg-gray-50 rounded-xl p-4">
                <div className="text-sm text-gray-600 mb-1">Art Size: <span className="font-medium">{artWidth}" x {artHeight}"</span></div>
                <div className="text-sm text-gray-600">Outside Dimensions: <span className="font-medium">{frameDimensions.width.toFixed(1)}" x {frameDimensions.height.toFixed(1)}"</span></div>
              </div>

              <Button 
                className="w-full bg-gradient-to-r from-gray-800 to-black text-white hover:from-gray-700 hover:to-gray-900 py-6 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all"
                onClick={() => {}}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                ADD TO CART - ${price}.50
              </Button>
            </div>
          </div>

          {/* Right Side - Customization Options */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* AI Recommendations - Top Right */}
            <Card className="p-6 bg-white shadow-lg border-0 rounded-xl">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="flex items-center gap-2 font-medium text-gray-800">
                    <Sparkles className="w-5 h-5 text-purple-500" />
                    AI Frame Recommendations
                  </h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={refreshAiRecommendations}
                    className="flex items-center gap-1 hover:bg-gray-50 rounded-lg"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Refresh
                  </Button>
                </div>
                
                <div className="h-80 overflow-y-auto scrollbar-hide space-y-4 pr-2">
                  {aiRecommendations.slice(0, 15).map((recommendation) => (
                    <motion.div
                      key={recommendation.id}
                      className={`p-5 rounded-xl border cursor-pointer transition-all hover:shadow-lg ${
                        selectedFrame === recommendation.frame 
                          ? 'border-blue-500 bg-blue-50 shadow-md' 
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                      onClick={() => handleAiRecommendationClick(recommendation)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex items-start gap-5">
                        {/* Mini Preview - Made Bigger */}
                        <div className="flex-shrink-0">
                          <div 
                            className="relative shadow-lg rounded-lg overflow-hidden"
                            style={{
                              width: '64px',
                              height: '76px',
                              background: frames[recommendation.frame].texture,
                              padding: '4px'
                            }}
                          >
                            <div 
                              className="w-full h-full bg-white relative"
                              style={{
                                background: mattingColors.find(c => c.value === mattingColor)?.color || '#FFFFFF',
                                padding: '4px'
                              }}
                            >
                              <ImageWithFallback
                                src={selectedImage}
                                alt="AI recommendation"
                                className="w-full h-full object-cover rounded-sm"
                              />
                            </div>
                            
                            <div 
                              className="absolute inset-0 pointer-events-none rounded-lg"
                              style={{
                                background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%, rgba(0,0,0,0.2) 100%)'
                              }}
                            />
                          </div>
                        </div>
                        
                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="font-medium text-gray-800 text-base">{recommendation.title}</h4>
                            <div className="flex items-center gap-2 ml-2">
                              <recommendation.icon className="w-4 h-4 text-amber-500" />
                              <span className="text-sm font-medium text-gray-500">{recommendation.confidence}%</span>
                            </div>
                          </div>
                          
                          <p className="text-sm text-gray-600 mb-3 line-clamp-2">{recommendation.description}</p>
                          
                          <div className="flex items-center justify-between">
                            <Badge variant="secondary" className="text-sm px-3 py-1 bg-gray-100 text-gray-700">
                              {recommendation.style}
                            </Badge>
                            <div className="text-base font-semibold text-green-600">
                              ${recommendation.price}.50
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>

            {/* All Customization Options in One Scrollable Container */}
            <Card className="p-6 bg-white shadow-lg border-0 rounded-xl">
              <div className="max-h-[800px] overflow-y-auto scrollbar-hide space-y-8 pr-2">
                
                {/* Art Dimensions */}
                <div className="space-y-6">
                  <h3 className="font-medium text-gray-800">Art Dimensions</h3>
                  <div className="grid grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-medium mb-4 text-gray-700 tracking-wide">ART WIDTH (INCH)</label>
                      <div className="flex items-center gap-4">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setArtWidth(Math.max(4, artWidth - 1))}
                          className="w-10 h-10 p-0 rounded-full hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="text-2xl font-medium w-16 text-center text-gray-800">{artWidth}"</span>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setArtWidth(Math.min(40, artWidth + 1))}
                          className="w-10 h-10 p-0 rounded-full hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-4 text-gray-700 tracking-wide">ART HEIGHT (INCH)</label>
                      <div className="flex items-center gap-4">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setArtHeight(Math.max(4, artHeight - 1))}
                          className="w-10 h-10 p-0 rounded-full hover:bg-gray-50"
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="text-2xl font-medium w-16 text-center text-gray-800">{artHeight}"</span>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setArtHeight(Math.min(40, artHeight + 1))}
                          className="w-10 h-10 p-0 rounded-full hover:bg-gray-50"
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-8">
                  {/* Frame Option */}
                  <div className="space-y-4">
                    <label className="block font-medium text-gray-800">Frame Option</label>
                    <Button 
                      variant={frameOption === 'STANDARD' ? 'default' : 'outline'}
                      onClick={() => setFrameOption('STANDARD')}
                      className="bg-gradient-to-r from-gray-800 to-black text-white hover:from-gray-700 hover:to-gray-900 px-6 py-3 rounded-lg shadow-md"
                    >
                      STANDARD FRAMING
                    </Button>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-8">
                  {/* Frame Style with Color Grid */}
                  <div className="space-y-6">
                    <label className="block font-medium text-gray-800">Frame Style</label>
                    <div className="space-y-4">
                      <div className="inline-block">
                        <div className="bg-gradient-to-r from-gray-800 to-black text-white px-4 py-2 rounded-lg text-sm font-medium">
                          {currentFrame.name} - ${currentFrame.basePrice}
                        </div>
                      </div>
                      
                      {/* Frame Color Grid */}
                      <div className="grid grid-cols-8 gap-3 relative">
                        {Object.entries(frames).map(([key, frame]) => (
                          <div key={key} className="relative">
                            <button
                              onClick={() => setSelectedFrame(key)}
                              className={`w-12 h-12 rounded-xl border-2 transition-all hover:shadow-md hover:scale-105 ${
                                selectedFrame === key 
                                  ? 'border-blue-500 ring-2 ring-blue-100 shadow-md' 
                                  : 'border-gray-200 hover:border-gray-400'
                              }`}
                              style={{ 
                                background: frame.texture
                              }}
                              title={`${frame.name} - ${frame.basePrice}`}
                            >
                              {selectedFrame === key && (
                                <div className="absolute inset-0 rounded-xl bg-blue-500/20" />
                              )}
                            </button>
                            <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 text-xs text-gray-700 font-medium whitespace-nowrap bg-white/90 px-1 rounded text-center z-10 min-w-max">
                              {frame.name}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-8">
                  {/* Black and White Frames */}
                  <div className="space-y-4">
                    <label className="block font-medium text-gray-800">Black and White Frames</label>
                    <div className="flex gap-4">
                      {['black', 'gray', 'white'].map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedFrame(color)}
                          className={`w-16 h-16 rounded-xl border-2 transition-all hover:shadow-md hover:scale-105 ${
                            selectedFrame === color 
                              ? 'border-blue-500 ring-2 ring-blue-100 shadow-md' 
                              : 'border-gray-200 hover:border-gray-400'
                          }`}
                          style={{ background: frames[color].texture }}
                        >
                          {selectedFrame === color && (
                            <div className="w-full h-full rounded-xl bg-blue-500/20" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-8">
                  {/* Face Width and Frame Depth */}
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="block font-medium text-gray-800">Face Width</label>
                      <div className="flex gap-3">
                        {['1"', '2"'].map((width) => (
                          <Button
                            key={width}
                            variant={faceWidth === width ? 'default' : 'outline'}
                            onClick={() => setFaceWidth(width)}
                            className={`px-4 py-2 rounded-lg transition-all ${
                              faceWidth === width 
                                ? 'bg-gradient-to-r from-gray-800 to-black text-white shadow-md' 
                                : 'hover:bg-gray-50'
                            }`}
                          >
                            {width}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="block font-medium text-gray-800">Frame Depth</label>
                      <div className="flex gap-3">
                        {['3/4"', '1 1/4"'].map((depth) => (
                          <Button
                            key={depth}
                            variant={frameDepth === depth ? 'default' : 'outline'}
                            onClick={() => setFrameDepth(depth)}
                            className={`px-4 py-2 rounded-lg transition-all ${
                              frameDepth === depth 
                                ? 'bg-gradient-to-r from-gray-800 to-black text-white shadow-md' 
                                : 'hover:bg-gray-50'
                            }`}
                          >
                            {depth}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-8">
                  {/* Glass and Matting */}
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <label className="block font-medium text-gray-800">Glass</label>
                      <div className="space-y-3">
                        {['UV PLEXI', 'REGULAR GLASS'].map((glass) => (
                          <Button
                            key={glass}
                            variant={glassOption === glass ? 'default' : 'outline'}
                            onClick={() => setGlassOption(glass)}
                            className={`w-full text-xs justify-start px-4 py-3 rounded-lg transition-all ${
                              glassOption === glass 
                                ? 'bg-gradient-to-r from-gray-800 to-black text-white shadow-md' 
                                : 'hover:bg-gray-50'
                            }`}
                          >
                            {glass}
                          </Button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-4">
                      <label className="block font-medium text-gray-800">Matting</label>
                      <div className="space-y-3">
                        {['ACID FREE 4PLY MAT', 'NONE'].map((matting) => (
                          <Button
                            key={matting}
                            variant={mattingOption === matting ? 'default' : 'outline'}
                            onClick={() => setMattingOption(matting)}
                            className={`w-full text-xs justify-start px-4 py-3 rounded-lg transition-all ${
                              mattingOption === matting 
                                ? 'bg-gradient-to-r from-gray-800 to-black text-white shadow-md' 
                                : 'hover:bg-gray-50'
                            }`}
                          >
                            {matting}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-8">
                  {/* Mounting Type */}
                  <div className="space-y-4">
                    <label className="block font-medium text-gray-800">Mounting Type</label>
                    <Button
                      variant="default"
                      className="bg-gradient-to-r from-gray-800 to-black text-white hover:from-gray-700 hover:to-gray-900 px-6 py-3 rounded-lg shadow-md"
                    >
                      DRY MOUNT
                    </Button>
                  </div>
                </div>

                {/* Matting Size */}
                {mattingOption !== 'NONE' && (
                  <div className="border-t border-gray-100 pt-8">
                    <div className="space-y-4">
                      <label className="block font-medium text-gray-800">Matting Size</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['NONE', '1"', '1 1/2"', '2"', '2 1/2"', '3"', '3 1/2"', '4"', '4 1/2"'].map((size) => (
                          <Button
                            key={size}
                            variant={mattingSize === size ? 'default' : 'outline'}
                            onClick={() => setMattingSize(size)}
                            className={`text-sm px-3 py-2 rounded-lg transition-all ${
                              mattingSize === size 
                                ? 'bg-gradient-to-r from-gray-800 to-black text-white shadow-md' 
                                : 'hover:bg-gray-50'
                            }`}
                            size="sm"
                          >
                            {size}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Matting Color */}
                {mattingOption !== 'NONE' && (
                  <div className="border-t border-gray-100 pt-8">
                    <div className="space-y-6">
                      <label className="block font-medium text-gray-800">Matting Color</label>
                      <div className="space-y-4">
                        <div className="inline-block">
                          <div className="bg-gradient-to-r from-gray-800 to-black text-white px-4 py-2 rounded-lg text-sm font-medium">
                            {mattingColors.find(c => c.value === mattingColor)?.name || 'WHITE'}
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-11 gap-2">
                          {mattingColors.map((color) => (
                            <button
                              key={color.value}
                              onClick={() => setMattingColor(color.value)}
                              className={`w-10 h-10 rounded-xl border-2 transition-all hover:shadow-md hover:scale-105 ${
                                mattingColor === color.value 
                                  ? 'border-blue-500 ring-2 ring-blue-100 shadow-md' 
                                  : 'border-gray-300 hover:border-gray-500'
                              }`}
                              style={{ backgroundColor: color.color }}
                              title={color.name}
                            >
                              {mattingColor === color.value && (
                                <div className="w-full h-full rounded-xl bg-blue-500/20" />
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Accent Matting Size */}
                {mattingOption !== 'NONE' && (
                  <div className="border-t border-gray-100 pt-8">
                    <div className="space-y-4">
                      <label className="block font-medium text-gray-800">Accent Matting Size</label>
                      <div className="flex gap-3">
                        {['NONE', '1/8"', '1/4"'].map((size) => (
                          <Button
                            key={size}
                            variant={accentMattingSize === size ? 'default' : 'outline'}
                            onClick={() => setAccentMattingSize(size)}
                            className={`px-4 py-2 rounded-lg transition-all ${
                              accentMattingSize === size 
                                ? 'bg-gradient-to-r from-gray-800 to-black text-white shadow-md' 
                                : 'hover:bg-gray-50'
                            }`}
                          >
                            {size}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </Card>


          </div>
        </div>
      </div>
    </div>
  );
}