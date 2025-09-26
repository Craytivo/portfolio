"use client";

import { cn } from "@/lib/utils";
import Image, { ImageProps } from "next/image";

type BrowserFrameProps = {
  className?: string;
  children?: React.ReactNode;
  imageProps?: Omit<ImageProps, "fill"> & { fill?: boolean };
};

export default function BrowserFrame({ className, children, imageProps }: BrowserFrameProps) {
  return (
    <div className={cn("relative w-full rounded-2xl border border-neutral-light bg-neutral-surface shadow-xl overflow-hidden", className)}>
      <div className="bg-neutral-dark h-6 flex items-center gap-1 px-3">
  <span className="w-3 h-3 rounded-full bg-brand" />
  <span className="w-3 h-3 rounded-full bg-accent" />
  <span className="w-3 h-3 rounded-full bg-neutral-light" />
      </div>
      {imageProps ? (
        <Image {...imageProps} className={cn("object-cover w-full", imageProps.className)} />
      ) : (
        children
      )}
    </div>
  );
}
