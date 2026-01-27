import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Star, Heart } from "lucide-react";
import heroImage from "@/assets/webtoon-hero.jpg";
import { HeroSlideshow } from "./HeroSlideshow";

export function HeroSection() {
  return (
    <section className="relative min-h-screen pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        {/* Hero Slideshow */}
        <HeroSlideshow />
        
        {/* Stats Section */}
        <div className="flex justify-center gap-8 mt-12 animate-fade-in">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">500K+</div>
            <div className="text-sm text-muted-foreground">Active Readers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">10K+</div>
            <div className="text-sm text-muted-foreground">Webtoons</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">50+</div>
            <div className="text-sm text-muted-foreground">Genres</div>
          </div>
        </div>
      </div>
    </section>
  );
}