import {
  Droplets,
  Gauge,
  Waves,
  CloudRain,
  Grid3x3,
  Activity,
  Wrench,
  RefreshCw,
  Layers,
  ShieldAlert,
  AlertTriangle,
  Pipette,
  HardHat,
  ShieldCheck,
  FileCheck2,
  Sparkles,
  Clock,
  ThumbsUp,
  MessageSquare,
  ClipboardCheck,
  ReceiptText,
  CheckCircle2,
  Home,
  Building2,
  Castle,
  Users,
  Briefcase,
  Store,
  type LucideProps,
} from "lucide-react";

const iconMap = {
  Droplets,
  Gauge,
  Waves,
  CloudRain,
  Grid3x3,
  Activity,
  Wrench,
  RefreshCw,
  Layers,
  ShieldAlert,
  AlertTriangle,
  Pipette,
  HardHat,
  ShieldCheck,
  FileCheck2,
  Sparkles,
  Clock,
  ThumbsUp,
  MessageSquare,
  ClipboardCheck,
  ReceiptText,
  CheckCircle2,
  Home,
  Building2,
  Castle,
  Users,
  Briefcase,
  Store,
};

export type IconName = keyof typeof iconMap;

interface DynamicIconProps extends LucideProps {
  name: IconName;
}

export function DynamicIcon({ name, ...props }: DynamicIconProps) {
  const Icon = iconMap[name] ?? Wrench;
  return <Icon {...props} />;
}
