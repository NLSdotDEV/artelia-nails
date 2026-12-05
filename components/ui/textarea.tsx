import * as React from "react";
import { cn } from "@/services/ui/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "placeholder:text-warm-neutral/50 border-rose-accent/35 flex min-h-20 w-full rounded-md border bg-white px-3 py-2 text-sm text-warm-neutral shadow-xs transition-[color,box-shadow] outline-none disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-bordeaux focus-visible:ring-bordeaux/20 focus-visible:ring-[3px]",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
