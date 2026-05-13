import {
  Stethoscope, HeartPulse, Wind, Pill, Bone, Brain,
  Droplets, Ear, Droplet, Eye, Sparkles, Smile,
  AlertTriangle, Scissors,
  type LucideProps,
} from 'lucide-react';
import type { FC } from 'react';

const iconMap: Record<string, FC<LucideProps>> = {
  stethoscope: Stethoscope,
  'heart-pulse': HeartPulse,
  wind: Wind,
  pill: Pill,
  bone: Bone,
  brain: Brain,
  droplets: Droplets,
  ear: Ear,
  droplet: Droplet,
  eye: Eye,
  sparkles: Sparkles,
  smile: Smile,
  'alert-triangle': AlertTriangle,
  scissors: Scissors,
};

interface DeptIconProps extends LucideProps {
  name: string;
}

export default function DeptIcon({ name, size = 20, ...props }: DeptIconProps) {
  const IconComponent = iconMap[name];
  if (!IconComponent) return null;
  return <IconComponent size={size} {...props} />;
}
