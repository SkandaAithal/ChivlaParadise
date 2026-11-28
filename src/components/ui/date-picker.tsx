"use client";

import { CalendarIcon } from "lucide-react";
import * as React from "react";
import { cn } from "@/lib/utils";
import { Calendar } from "./calendar";
import { FIELD_CLASS } from "./input";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

const DISPLAY_FORMAT = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const toDate = (value: string) =>
  value ? new Date(`${value}T00:00:00Z`) : undefined;

const toValue = (date: Date) =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");

const toLocalDate = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day);
};

type DatePickerProps = Omit<
  React.ComponentProps<"button">,
  "value" | "onChange"
> & {
  value: string;
  onChange: (value: string) => void;
  minDate?: string;
};

function DatePicker({
  value,
  onChange,
  minDate,
  className,
  ...props
}: DatePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const selected = value ? toLocalDate(value) : undefined;
  const min = minDate ? toLocalDate(minDate) : undefined;

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="date-picker"
          data-empty={value === "" && !isOpen}
          className={cn(
            FIELD_CLASS,
            "flex h-12 items-center justify-between gap-2 text-left",
            className,
          )}
          {...props}
        >
          <span className="truncate">
            {value ? DISPLAY_FORMAT.format(toDate(value)) : ""}
          </span>
          <CalendarIcon className="text-muted-foreground size-4 shrink-0 opacity-60" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={selected}
          defaultMonth={selected ?? min}
          disabled={min ? { before: min } : undefined}
          onSelect={(date) => {
            if (date) {
              onChange(toValue(date));
            }

            setIsOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

export { DatePicker };
