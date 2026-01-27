import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
export const getRandomGradient = () => {
  const gradients = [
    "from-purple-900/80 via-blue-900/60 to-pink-900/80",
    "from-cyan-900/80 via-purple-900/60 to-pink-900/80",
    "from-emerald-900/80 via-teal-900/60 to-blue-900/80"
  ];
  return gradients[Math.floor(Math.random() * gradients.length)];
};