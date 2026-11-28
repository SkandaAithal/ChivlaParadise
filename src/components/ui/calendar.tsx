"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type * as React from "react";
import { DayPicker, getDefaultClassNames } from "react-day-picker";
import { cn } from "@/lib/utils";

const NAV_BUTTON_CLASS =
  "text-muted-foreground hover:bg-accent hover:text-foreground inline-flex size-9 cursor-pointer items-center justify-center rounded-full aria-disabled:opacity-50";

function CalendarChevron({
  orientation,
}: {
  orientation?: "up" | "down" | "left" | "right";
}) {
  return orientation === "left" ? (
    <ChevronLeftIcon className="size-4" />
  ) : (
    <ChevronRightIcon className="size-4" />
  );
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  const defaults = getDefaultClassNames();

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        root: cn("w-fit", defaults.root),
        months: cn("relative flex flex-col", defaults.months),
        month: cn("flex w-full flex-col gap-3", defaults.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex items-center justify-between",
          defaults.nav,
        ),
        button_previous: cn(NAV_BUTTON_CLASS, defaults.button_previous),
        button_next: cn(NAV_BUTTON_CLASS, defaults.button_next),
        month_caption: cn(
          "flex h-9 items-center justify-center",
          defaults.month_caption,
        ),
        caption_label: cn("font-medium select-none", defaults.caption_label),
        month_grid: cn("border-collapse", defaults.month_grid),
        weekdays: cn("flex", defaults.weekdays),
        weekday: cn(
          "text-muted-foreground w-10 text-xs font-normal select-none",
          defaults.weekday,
        ),
        week: cn("mt-1 flex", defaults.week),
        day: cn("size-10 p-0 text-center select-none", defaults.day),
        day_button: cn(
          "hover:bg-accent focus-visible:ring-primary size-10 cursor-pointer rounded-full text-sm outline-none focus-visible:ring-2",
          defaults.day_button,
        ),
        today: cn("text-primary font-semibold", defaults.today),
        selected: cn(
          "[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary",
          defaults.selected,
        ),
        outside: cn("text-muted-foreground opacity-60", defaults.outside),
        disabled: cn("text-muted-foreground opacity-40", defaults.disabled),
        hidden: cn("invisible", defaults.hidden),
        ...classNames,
      }}
      components={{ Chevron: CalendarChevron }}
      {...props}
    />
  );
}

export { Calendar };
