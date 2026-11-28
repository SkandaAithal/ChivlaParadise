"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const PATH_COUNT = 36;
const OPACITY_KEYFRAMES = [0.3, 0.8, 0.2, 0.6, 0.1, 0.4, 0.05, 0.3];
const OPACITY_TIMES = [0, 0.3, 0.5, 0.7, 0.8, 0.9, 0.95, 1];
const PATH_KEYFRAMES = [0.3, 1, 0.3];
const PATH_OFFSET_KEYFRAMES = [0, 1, 0];

const getPaths = (position: number) =>
  Array.from({ length: PATH_COUNT }, (_, i) => {
    const shift = i * 5 * position;
    const strokeOpacity = 0.1 + i * 0.03;

    return {
      id: i,
      d: `M-${380 - shift} -${189 + i * 6}C-${380 - shift} -${189 + i * 6} -${
        312 - shift
      } ${216 - i * 6} ${152 - shift} ${343 - i * 6}C${616 - shift} ${
        470 - i * 6
      } ${684 - shift} ${875 - i * 6} ${684 - shift} ${875 - i * 6}`,
      width: 0.5 + i * 0.03,
      strokeOpacity: OPACITY_KEYFRAMES.map((value) => value * strokeOpacity),
      duration: 20 + ((i * 7) % 10),
    };
  });

export function FloatingPaths({
  position,
  className = "text-yellow-500",
}: {
  position: number;
  className?: string;
}) {
  const paths = getPaths(position);

  return (
    <div className="pointer-events-none absolute inset-0">
      <svg
        className={cn("h-full w-full", className)}
        viewBox="0 0 696 316"
        fill="none"
      >
        <title>Background Paths</title>
        {paths.map((path) => (
          <motion.path
            key={path.id}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            initial={{ pathLength: 0.3, strokeOpacity: path.strokeOpacity[0] }}
            animate={{
              pathLength: PATH_KEYFRAMES,
              pathOffset: PATH_OFFSET_KEYFRAMES,
              strokeOpacity: path.strokeOpacity,
            }}
            transition={{
              duration: path.duration,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              strokeOpacity: {
                duration: path.duration,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                times: OPACITY_TIMES,
              },
            }}
          />
        ))}
      </svg>
    </div>
  );
}
