import { cn } from "@/lib/utils";

type TagTone = "primary" | "neutral";

type TagProps = {
  label: string;
  tone?: TagTone;
};

const toneStyles: Record<TagTone, string> = {
  primary: "bg-primary/10 text-primary border-primary/30",
  neutral: "bg-muted text-muted-foreground border-border",
};

export function Tag({ label, tone = "neutral" }: TagProps) {
  return <span className={cn("rounded-full border px-3 py-1 text-xs font-medium", toneStyles[tone])}>{label}</span>;
}
