import type * as React from "react";
import { cn } from "@/lib/utils";
import { FIELD_CLASS } from "./input";

function Textarea({
  className,
  placeholder = " ",
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      placeholder={placeholder}
      className={cn(
        FIELD_CLASS,
        "flex field-sizing-content min-h-28 py-3",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
