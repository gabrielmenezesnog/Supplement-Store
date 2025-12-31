import { cn } from "@/lib/utils";

type ChipProps = {
  label: string;
  selected?: boolean;
  onClick?: () => void;
};

export function Chip({ label, selected, onClick }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1 text-sm font-medium transition-colors",
        selected ? "bg-primary text-primary-foreground border-primary" : "bg-transparent text-foreground",
      )}
    >
      {label}
    </button>
  );
}
