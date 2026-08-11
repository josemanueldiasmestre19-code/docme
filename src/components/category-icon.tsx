import {
  BarChart3,
  FileSignature,
  FileText,
  LineChart,
  ListChecks,
  Megaphone,
  Palette,
  Presentation,
  Receipt,
  Rocket,
  Scale,
  Target,
  Users,
  type LucideProps,
} from "lucide-react";

const ICONS: Record<string, React.ComponentType<LucideProps>> = {
  Presentation,
  LineChart,
  Scale,
  Users,
  ListChecks,
  Megaphone,
  Target,
  BarChart3,
  FileSignature,
  Palette,
  Rocket,
  Receipt,
};

export function CategoryIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = ICONS[name] ?? FileText;
  return <Icon {...props} />;
}
