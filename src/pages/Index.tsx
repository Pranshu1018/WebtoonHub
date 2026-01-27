import { HeroSlideshow } from "@/components/HeroSlideshow";
import { FeaturedSection } from "@/components/FeaturedSection";
import { ContinueReading } from "@/components/ContinueReading";
import { Footer } from "@/components/Footer";
import { useSearchParams } from "react-router-dom";
import { Navigation } from "@/components/Navigation"; // Keep navigation if needed elsewhere

const Index = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search');

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Keep Navigation if you have auth/other important links */}
      <Navigation />
      
      <main className="flex-1">
        {/* HeroSlideshow - only show when no search query */}
        {!searchQuery && (
          <div className="relative">
            <HeroSlideshow />
            {/* Optional decorative element at bottom of hero */}
            <div className="absolute bottom-0 left-0 right-0 h-8 bg-background z-10"></div>
          </div>
        )}
        
        {/* Search results or regular content */}
        {searchQuery ? (
          <div className="container mx-auto px-6 py-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-2">Search Results</h2>
              <p className="text-muted-foreground">
                Showing results for "{searchQuery}"
              </p>
            </div>
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Search functionality is coming soon! For now, browse our featured comics below.
              </p>
            </div>
            <FeaturedSection />
          </div>
        ) : (
          <div className="container mx-auto px-6 py-12 space-y-12">
            {/* Add margin-top if HeroSlideshow is present */}
            <ContinueReading className={!searchQuery ? "mt-6" : ""} />
            <FeaturedSection />
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;