import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  light?: boolean;
  centered?: boolean;
  className?: string;
}

export default function SectionEyebrow({
  children,
  light = false,
  centered = false,
  className,
}: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.7rem] font-body text-[0.7rem] font-semibold tracking-[0.22em] uppercase mb-[1.1rem]",
        "before:content-[''] before:w-6 before:h-[2px] before:rounded-sm before:flex-shrink-0",
        light
          ? "text-azure-lt before:bg-azure-lt"
          : "text-azure before:bg-azure",
        centered && "justify-center",
        className
      )}
    >
      {children}
    </span>
  );
}
