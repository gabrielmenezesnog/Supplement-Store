import { Search } from "lucide-react";
import { Input } from "@/components/atoms/input";
import { cn } from "@/lib/utils";

export type SearchBarProps = {
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
  className?: string;
};

export function SearchBar({ value, placeholder, onChange, className }: SearchBarProps) {
  return (
    <div className={cn("flex items-center gap-2 rounded-lg border bg-card px-3 py-2", className)}>
      <Search className="h-5 w-5 text-muted-foreground" />
      <Input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
      />
    </div>
  );
}
