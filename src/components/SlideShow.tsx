import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Heart, Star } from 'lucide-react';

const HeroSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      id: 1,
      title: "Shadow Chronicles: The Awakening",
      subtitle: "SEASON 1 | 2024",
      description: "A young academy student discovers dark powers within herself while uncovering ancient conspiracies that threaten to destroy both the magical and mundane worlds.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&h=600&fit=crop",
      gradient: "from-purple-900/80 via-blue-900/60 to-pink-900/80",
      genres: ["Fantasy", "Action", "Supernatural"],
      rating: 4.8,
      episodes: 24
    },
    {
      id: 2,
      title: "Neon Dreams",
      subtitle: "ONGOING | 2024",
      description: "In a cyberpunk future where memories can be stolen, a young hacker must navigate corporate espionage and digital warfare to save her sister's consciousness.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&h=600&fit=crop",
      gradient: "from-cyan-900/80 via-purple-900/60 to-pink-900/80",
      genres: ["Sci-Fi", "Thriller", "Cyberpunk"],
      rating: 4.6,
      episodes: 18
    },
    {
      id: 3,
      title: "Mystic Academy",
      subtitle: "COMPLETED | 2024",
      description: "Students at a prestigious magical academy must master their abilities while uncovering the dark secrets hidden within the school's ancient walls.",
      image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1200&h=600&fit=crop",
      gradient: "from-emerald-900/80 via-teal-900/60 to-blue-900/80",
      genres: ["Fantasy", "School", "Magic"],
      rating: 4.9,
      episodes: 32
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 to-purple-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 transition-all duration-1000 ease-in-out">
        <img
          src={currentSlideData.image}
          alt={currentSlideData.title}
          className="h-full w-full object-cover"
        />
        <div className={`absolute inset-0 bg-gradient-to-r ${currentSlideData.gradient}`} />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Navigation Header */}
      <nav className="relative z-10 flex items-center justify-between p-6">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded bg-gradient-to-r from-cyan-400 to-purple-500" />
          <span className="text-2xl font-bold text-white">WebtoonHub</span>
        </div>
        <div className="hidden md:flex items-center space-x-8 text-white/90">
          <a href="#" className="hover:text-cyan-400 transition-colors">Home</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Favorites</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Trending</a>
          <a href="#" className="hover:text-cyan-400 transition-colors">Genres</a>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl animate-in fade-in-50 slide-in-from-left-8 duration-1000">
            {/* Subtitle */}
            <div className="mb-4 text-cyan-400 font-semibold tracking-wider">
              {currentSlideData.subtitle}
            </div>

            {/* Title */}
            <h1 className="mb-6 text-5xl md:text-7xl font-bold text-white leading-tight">
              {currentSlideData.title}
            </h1>

            {/* Rating and Episodes */}
            <div className="flex items-center space-x-6 mb-6">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(currentSlideData.rating)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-400'
                    }`}
                  />
                ))}
                <span className="ml-2 text-white font-semibold">{currentSlideData.rating}</span>
              </div>
              <div className="text-white/80">
                {currentSlideData.episodes} Episodes
              </div>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mb-6">
              {currentSlideData.genres.map((genre) => (
                <span
                  key={genre}
                  className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm rounded-full border border-white/30"
                >
                  {genre}
                </span>
              ))}
            </div>

            {/* Description */}
            <p className="mb-8 text-lg text-white/90 leading-relaxed max-w-2xl">
              {currentSlideData.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center space-x-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-cyan-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                <Play className="h-5 w-5" />
                <span>Read Now</span>
              </button>
              <button className="flex items-center justify-center space-x-3 bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/30 transition-all duration-300 border border-white/30">
                <Heart className="h-5 w-5" />
                <span>Save for later</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all duration-300 backdrop-blur-sm"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 text-white hover:bg-black/70 transition-all duration-300 backdrop-blur-sm"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 bg-cyan-400'
                : 'w-2 bg-white/50 hover:bg-white/80'
            }`}
          />
        ))}
      </div>

      {/* Auto-play Control */}
      <button
        onClick={() => setIsAutoPlaying(!isAutoPlaying)}
        className="absolute bottom-8 right-8 z-20 px-4 py-2 bg-black/50 text-white text-sm rounded-full hover:bg-black/70 transition-all duration-300 backdrop-blur-sm"
      >
        {isAutoPlaying ? 'Pause' : 'Play'}
      </button>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        />
      </div>
    </div>
  );
};

export default HeroSlideshow;