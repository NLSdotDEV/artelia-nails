import * as React from "react";
import { cn } from "@/services/ui/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-warm-neutral/50 selection:bg-primary selection:text-primary-foreground border-rose-accent/35 h-10 w-full min-w-0 rounded-md border bg-white px-3 py-2 text-sm text-warm-neutral shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-bordeaux focus-visible:ring-bordeaux/20 focus-visible:ring-[3px]",
        className
      )}
      {...props}
    />
  );
}

export { Input };
