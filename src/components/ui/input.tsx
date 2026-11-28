import type * as React from "react";
import { cn } from "@/lib/utils";

const FIELD_CLASS =
  "peer border-border text-foreground selection:bg-primary selection:text-primary-foreground hover:border-foreground/25 focus-visible:border-primary focus-visible:ring-primary aria-invalid:border-destructive aria-invalid:ring-destructive w-full min-w-0 rounded-md border bg-transparent px-4 text-base transition-[color,border-color,box-shadow] outline-none placeholder:text-transparent autofill:shadow-[inset_0_0_0_1000px_var(--background)] autofill:[-webkit-text-fill-color:var(--foreground)] focus-visible:ring-1 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50";

function Input({
  className,
  type,
  placeholder = " ",
  ...props
}: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      placeholder={placeholder}
      className={cn(FIELD_CLASS, "flex h-12", className)}
      {...props}
    />
  );
}

export { FIELD_CLASS, Input };
