import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Bell, Share2, Star, MessageCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface MobileActionBarProps {
  isSubscribed?: boolean;
  isLiked?: boolean;
  isFavorited?: boolean;
  onSubscribe?: () => void;
  onLike?: () => void;
  onFavorite?: () => void;
  onShare?: () => void;
  onComment?: () => void;
}

export function MobileActionBar({
  isSubscribed = false,
  isLiked = false,
  isFavorited = false,
  onSubscribe,
  onLike,
  onFavorite,
  onShare,
  onComment,
}: MobileActionBarProps) {
  const { toast } = useToast();
  const [localIsSubscribed, setLocalIsSubscribed] = useState(isSubscribed);
  const [localIsLiked, setLocalIsLiked] = useState(isLiked);
  const [localIsFavorited, setLocalIsFavorited] = useState(isFavorited);

  const handleSubscribe = () => {
    setLocalIsSubscribed(!localIsSubscribed);
    toast({
      title: localIsSubscribed ? "Unsubscribed" : "Subscribed!",
      description: localIsSubscribed 
        ? "You will no longer receive notifications" 
        : "You'll be notified of new episodes",
    });
    onSubscribe?.();
  };

  const handleLike = () => {
    setLocalIsLiked(!localIsLiked);
    toast({
      title: localIsLiked ? "Like removed" : "Liked!",
      description: localIsLiked ? "Comic removed from liked" : "Added to your liked comics",
    });
    onLike?.();
  };

  const handleFavorite = () => {
    setLocalIsFavorited(!localIsFavorited);
    toast({
      title: localIsFavorited ? "Removed from favorites" : "Added to favorites!",
      description: localIsFavorited 
        ? "Comic removed from favorites" 
        : "You can find this in your favorites",
    });
    onFavorite?.();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: document.title,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "Comic link copied to clipboard",
      });
    }
    onShare?.();
  };

  const handleComment = () => {
    // Scroll to comments section
    const commentsSection = document.getElementById('comments-section');
    if (commentsSection) {
      commentsSection.scrollIntoView({ behavior: 'smooth' });
    }
    onComment?.();
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-lg border-t border-border p-4 md:hidden">
      <div className="flex items-center justify-around max-w-md mx-auto">
        <Button
          variant={localIsSubscribed ? "default" : "outline"}
          size="sm"
          onClick={handleSubscribe}
          className="flex-1 mr-2 hover-lift"
        >
          <Bell className={`w-4 h-4 mr-1 ${localIsSubscribed ? "fill-current" : ""}`} />
          {localIsSubscribed ? "Subscribed" : "Subscribe"}
        </Button>

        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleLike}
            className={`hover-lift ${localIsLiked ? "text-red-500" : ""}`}
          >
            <Heart className={`w-5 h-5 ${localIsLiked ? "fill-current" : ""}`} />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleFavorite}
            className={`hover-lift ${localIsFavorited ? "text-accent" : ""}`}
          >
            <Star className={`w-5 h-5 ${localIsFavorited ? "fill-current" : ""}`} />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleComment}
            className="hover-lift"
          >
            <MessageCircle className="w-5 h-5" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleShare}
            className="hover-lift"
          >
            <Share2 className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}