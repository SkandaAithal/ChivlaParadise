"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = (props: ToasterProps) => (
  <Sonner theme="light" position="bottom-right" richColors {...props} />
);

export { Toaster };
