import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Play, Star, Eye, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    id: 1,
    title: "Dragon's Quest: The Awakening",
    author: "Kim Yuna",
    genre: "Fantasy",
    description: "Join our hero on an epic journey through mystical lands filled with dragons, magic, and ancient secrets waiting to be discovered.",
    rating: 4.9,
    likes: 126000,
    views: 5800000,
    image: "https://thenewsfetcher.com/wp-content/uploads/2022/02/Front.jpg",
    slug: "dragons-quest",
    isNew: true
  },
  {
    id: 2,
    title: "Moonlight Romance",
    author: "Park Sora", 
    genre: "Romance",
    description: "A heartwarming tale of love that blooms under the moonlight, where two souls find each other against all odds.",
    rating: 4.8,
    likes: 98000,
    views: 4200000,
    image: "https://i.pinimg.com/originals/c5/d9/62/c5d9622b29d237186e27cf0072b208fe.jpg",
    slug: "moonlight-romance",
    isNew: false
  },
  {
    id: 3,
    title: "Daily Life Chronicles",
    author: "Lee Minho",
    genre: "Slice of Life", 
    description: "Experience the beauty in everyday moments through the eyes of ordinary people living extraordinary lives.",
    rating: 4.7,
    likes: 75000,
    views: 3100000,
    image: "https://i.pinimg.com/736x/8b/97/5d/8b975de984ee77f751608f3e5fb938a4.jpg",
    slug: "daily-life-chronicles",
    isNew: false
  }
];

export function HeroSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const currentWebtoon = slides[currentSlide];

  const handleReadNow = () => {
    navigate(`/comic/${currentWebtoon.slug}`);
  };

  return (
    <div className="relative h-[600px] overflow-hidden rounded-2xl">
      {/* Background Image */}
      <div className="absolute inset-0 transition-all duration-1000 ease-in-out">
        <img
          src={currentWebtoon.image}
          alt={currentWebtoon.title}
          className="h-full w-full object-cover"
          style={{ imageRendering: 'auto' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            {/* Badge */}
            {currentWebtoon.isNew && (
              <Badge className="mb-4 bg-primary text-primary-foreground animate-pulse">
                NEW EPISODE
              </Badge>
            )}

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
              {currentWebtoon.title}
            </h1>

            {/* Author & Genre */}
            <div className="flex items-center gap-4 mb-4 text-muted-foreground">
              <span>By {currentWebtoon.author}</span>
              <span>•</span>
              <Badge variant="secondary">{currentWebtoon.genre}</Badge>
            </div>

            {/* Description */}
            <p className="text-lg mb-6 text-muted-foreground leading-relaxed">
              {currentWebtoon.description}
            </p>

            {/* Stats */}
            <div className="flex items-center gap-6 mb-8">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{currentWebtoon.rating}</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-red-500" />
                <span>{(currentWebtoon.likes / 1000).toFixed(0)}K</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-blue-500" />
                <span>{(currentWebtoon.views / 1000000).toFixed(1)}M</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button size="lg" onClick={handleReadNow} className="gap-2">
                <Play className="h-4 w-4" />
                Read Now
              </Button>
              <Button variant="outline" size="lg">
                Add to Library
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/20 hover:bg-background/40 backdrop-blur-sm"
        onClick={goToPrevious}
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/20 hover:bg-background/40 backdrop-blur-sm"
        onClick={goToNext}
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-primary"
                  : "bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}