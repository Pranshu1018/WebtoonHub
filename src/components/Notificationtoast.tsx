import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bell, X, Check } from "lucide-react";

interface NotificationToastProps {
  title: string;
  message: string;
  type?: "info" | "success" | "warning" | "error";
  duration?: number;
  onClose?: () => void;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function NotificationToast({
  title,
  message,
  type = "info",
  duration = 5000,
  onClose,
  action,
}: NotificationToastProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, 300);
  };

  if (!isVisible) return null;

  const getTypeStyles = () => {
    switch (type) {
      case "success":
        return "border-green-500/50 bg-green-500/10 text-green-400";
      case "warning":
        return "border-yellow-500/50 bg-yellow-500/10 text-yellow-400";
      case "error":
        return "border-red-500/50 bg-red-500/10 text-red-400";
      default:
        return "border-primary/50 bg-primary/10 text-primary";
    }
  };

  const getIcon = () => {
    switch (type) {
      case "success":
        return <Check className="w-5 h-5" />;
      case "error":
      case "warning":
        return <Bell className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  return (
    <Card 
      className={`
        fixed top-4 right-4 z-50 p-4 min-w-80 max-w-md border shadow-lg
        ${getTypeStyles()}
        ${isExiting ? "animate-fade-out" : "animate-slide-in-right"}
      `}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          {getIcon()}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm mb-1">{title}</div>
          <div className="text-sm text-muted-foreground">{message}</div>
          
          {action && (
            <Button
              variant="ghost"
              size="sm"
              onClick={action.onClick}
              className="mt-2 p-0 h-auto text-xs underline hover:no-underline"
            >
              {action.label}
            </Button>
          )}
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={handleClose}
          className="h-6 w-6 hover:bg-transparent"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
}

// Hook for managing notifications
export function useNotifications() {
  const [notifications, setNotifications] = useState<Array<{
    id: string;
    title: string;
    message: string;
    type?: "info" | "success" | "warning" | "error";
    duration?: number;
    action?: {
      label: string;
      onClick: () => void;
    };
  }>>([]);

  const addNotification = (notification: Omit<(typeof notifications)[0], "id">) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications(prev => [...prev, { ...notification, id }]);
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return {
    notifications,
    addNotification,
    removeNotification,
  };
}