// src/components/ui/comic-status-badge.tsx
import { cn } from "@/lib/utils";
import { Badge, BadgeProps } from "@/components/ui/badge";

type ComicStatus = 'ongoing' | 'completed' | 'hiatus' | 'cancelled';

interface ComicStatusBadgeProps extends BadgeProps {
  status: ComicStatus;
}

export function ComicStatusBadge({ 
  status, 
  className,
  ...props 
}: ComicStatusBadgeProps) {
  const statusConfig = {
    ongoing: {
      text: 'Ongoing',
      class: 'bg-green-500 hover:bg-green-600'
    },
    completed: {
      text: 'Completed',
      class: 'bg-blue-500 hover:bg-blue-600'
    },
    hiatus: {
      text: 'Hiatus',
      class: 'bg-yellow-500 hover:bg-yellow-600'
    },
    cancelled: {
      text: 'Cancelled',
      class: 'bg-red-500 hover:bg-red-600'
    }
  };

  return (
    <Badge 
      className={cn(
        "text-xs font-semibold text-white px-2 py-1 shadow-sm",
        statusConfig[status].class,
        className
      )}
      {...props}
    >
      {statusConfig[status].text}
    </Badge>
  );
}