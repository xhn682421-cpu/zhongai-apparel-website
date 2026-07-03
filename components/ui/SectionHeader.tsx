import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
  inverted?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
  inverted = false,
}: SectionHeaderProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "text-xs font-semibold uppercase text-[#786b5e]",
          inverted && "text-[#b9aa9a]",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-4 text-3xl font-bold leading-tight text-[#211c18] sm:text-4xl",
          inverted && "text-[#f7f1e7]",
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mt-5 text-base leading-7 text-[#6f655c]",
          inverted && "text-[#cfc3b5]",
        )}
      >
        {description}
      </p>
    </div>
  );
}
