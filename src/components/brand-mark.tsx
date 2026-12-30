import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("size-9", className)}
    >
      <path
        d="M24 23C13 4 3 14 10 23c5 6 11 3 14 0Zm0 0C35 4 45 14 38 23c-5 6-11 3-14 0Zm0 0C5 33 15 44 24 36c6-5 3-11 0-13Zm0 0c19 10 9 21 0 13"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="3.5" fill="currentColor" />
    </svg>
  );
}
