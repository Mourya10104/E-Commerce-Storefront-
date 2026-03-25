import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-primary text-white hover:bg-opacity-90 shadow-md hover:shadow-lg transition-all",
      secondary: "bg-accent text-primary font-bold hover:bg-opacity-90",
      outline: "border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-white",
      ghost: "bg-transparent hover:bg-stone-100 dark:hover:bg-gray-800 text-gray-600",
    };

    const sizes = {
      sm: "h-9 px-4 text-xs font-semibold",
      md: "h-11 px-6 font-semibold",
      lg: "h-13 px-8 text-lg font-bold",
      icon: "h-11 w-11",
    };

    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-50 active:scale-95",
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
