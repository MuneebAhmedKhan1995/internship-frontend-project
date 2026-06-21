import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HeroCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const slides = [
    {
      id: 1,
      title: "iPhone 15 Pro",
      subtitle: "Next-generation performance",
      discount: "UP TO $200 OFF",
      cta: "SHOP NOW",
      bgColor: "bg-gradient-to-r from-gray-900 to-gray-700",
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800",
      textColor: "text-white",
      category: "Electronics"
    },
    {
      id: 2,
      title: "Nike Air Max",
      subtitle: "Just Do It",
      discount: "30% OFF",
      cta: "SHOP NOW",
      bgColor: "bg-gradient-to-r from-red-600 to-orange-500",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      textColor: "text-white",
      category: "Shoes"
    },
    {
      id: 3,
      title: "Summer Fashion",
      subtitle: "New Collection 2024",
      discount: "BUY 2 GET 1 FREE",
      cta: "SHOP NOW",
      bgColor: "bg-gradient-to-r from-pink-500 to-purple-600",
      image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
      textColor: "text-white",
      category: "Fashion"
    },
    {
      id: 4,
      title: "Premium Perfumes",
      subtitle: "Luxury Fragrances",
      discount: "UP TO 40% OFF",
      cta: "DISCOVER",
      bgColor: "bg-gradient-to-r from-amber-800 to-yellow-700",
      image: "https://maazsafder.store/cdn/shop/files/M1-1.jpg?v=1761725372&width=3840",
      textColor: "text-white",
      category: "Beauty"
    },
    {
      id: 5,
      title: "Sony Headphones",
      subtitle: "Noise Cancellation",
      discount: "25% OFF",
      cta: "SHOP NOW",
      bgColor: "bg-gradient-to-r from-blue-800 to-cyan-700",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
      textColor: "text-white",
      category: "Electronics"
    },
    {
      id: 6,
      title: "Home Decor",
      subtitle: "Transform Your Space",
      discount: "FLAT 50% OFF",
      cta: "EXPLORE",
      bgColor: "bg-gradient-to-r from-emerald-800 to-teal-700",
      image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
      textColor: "text-white",
      category: "Home"
    },
    {
      id: 7,
      title: "Gaming Laptops",
      subtitle: "Ultimate Gaming Experience",
      discount: "SAVE $500",
      cta: "SHOP NOW",
      bgColor: "bg-gradient-to-r from-purple-900 to-indigo-800",
      image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=800",
      textColor: "text-white",
      category: "Electronics"
    },
    {
      id: 8,
      title: "Fitness Gear",
      subtitle: "Get in Shape",
      discount: "20% OFF",
      cta: "SHOP NOW",
      bgColor: "bg-gradient-to-r from-green-700 to-lime-600",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
      textColor: "text-white",
      category: "Sports"
    },
    {
      id: 9,
      title: "Smart Watches",
      subtitle: "Track Your Health",
      discount: "15% OFF",
      cta: "BUY NOW",
      bgColor: "bg-gradient-to-r from-slate-800 to-gray-700",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
      textColor: "text-white",
      category: "Electronics"
    },
    {
      id: 10,
      title: "Kids Toys",
      subtitle: "Fun & Educational",
      discount: "BUY 1 GET 1",
      cta: "SHOP NOW",
      bgColor: "bg-gradient-to-r from-rose-500 to-pink-600",
      image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800",
      textColor: "text-white",
      category: "Toys"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const currentSlide = slides[currentIndex];

  return (
    <div className="relative w-full overflow-hidden">
      <div className={`${currentSlide.bgColor} w-full flex items-center`}>
        <div className="container mx-auto px-4 md:px-6 py-8 md:py-12">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            {/* Text Content - added right padding to prevent arrow overlap */}
            <div className="text-center md:text-left z-20 md:pr-8">
              <span className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-3 py-1 text-sm mb-4">
                {currentSlide.category}
              </span>
              <h2 className={`text-4xl md:text-6xl font-bold mb-4 ${currentSlide.textColor}`}>
                {currentSlide.title}
              </h2>
              <p className="text-xl md:text-2xl text-white/90 mb-4">
                {currentSlide.subtitle}
              </p>
              {currentSlide.discount && (
                <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-4">
                  <span className="text-2xl font-bold text-white">{currentSlide.discount}</span>
                </div>
              )}
              {currentSlide.cta && (
                <button className="bg-white text-gray-900 px-8 py-3 rounded-full hover:bg-gray-100 transition-colors font-semibold">
                  {currentSlide.cta}
                </button>
              )}
            </div>
            
            {/* Image - fills entire right side with NO space */}
            <div className="hidden md:block -my-8 md:-my-12 -mr-6 md:-mr-10">
              <img 
                src={currentSlide.image} 
                alt={currentSlide.title}
                className="w-full h-[320px] md:h-[420px] object-cover rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Arrows - moved further outward so they don't hide text */}
      <button
        onClick={goToPrevious}
        className="absolute left-1 md:-left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all z-30 ml-2 md:ml-0"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-1 md:-right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all z-30 mr-2 md:mr-0"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-white w-4' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroCarousel;