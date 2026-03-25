import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-md bg-stone-100 animate-shimmer dark:bg-gray-900", className)}
      {...props}
    />
  );
}

export { Skeleton };
