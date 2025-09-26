import React from "react";
import { cn } from "@/lib/utils";
import Badge, { type BadgeProps } from "@/components/ui/Badge";

export type SectionHeaderProps = {
  eyebrow?: React.ReactNode;
  eyebrowVariant?: BadgeProps["variant"];
  eyebrowSize?: BadgeProps["size"]; // sm | md
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  titleAs?: keyof JSX.IntrinsicElements; // e.g., 'h1' | 'h2' | 'h3'
  titleClassName?: string;
  descriptionClassName?: string;
  spacing?: "sm" | "md" | "lg";
};

const spacingMap = {
  sm: {
    eyebrow: "mb-3",
    title: "mb-3",
    wrapper: "mb-8",
  },
  md: {
    eyebrow: "mb-4",
    title: "mb-4",
    wrapper: "mb-12",
  },
  lg: {
    eyebrow: "mb-6",
    title: "mb-6",
    wrapper: "mb-16",
  },
} as const;

export default function SectionHeader({
  eyebrow,
  eyebrowVariant = "default",
  eyebrowSize = "sm",
  title,
  description,
  align = "center",
  className,
  titleAs = "h2",
  titleClassName,
  descriptionClassName,
  spacing = "md",
}: SectionHeaderProps) {
  const S = spacingMap[spacing];
  const TitleTag = titleAs as any;
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        S.wrapper,
        isCenter ? "text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <Badge
          variant={eyebrowVariant}
          size={eyebrowSize}
          className={cn(S.eyebrow, isCenter ? "mx-auto" : undefined)}
        >
          {eyebrow}
        </Badge>
      ) : null}

      <TitleTag
        className={cn(
          // base title style
          "font-heading font-bold",
          // color by heading level: H1–H3 navy; H4+ neutral-dark
          titleAs === "h1" || titleAs === "h2" || titleAs === "h3"
            ? "text-navy"
            : "text-neutral-dark",
          // responsive sizes
          titleAs === "h1"
            ? "text-4xl sm:text-5xl lg:text-6xl"
            : titleAs === "h3"
            ? "text-2xl sm:text-3xl"
            : "text-3xl sm:text-4xl",
          S.title,
          titleClassName
        )}
      >
        {title}
      </TitleTag>

      {description ? (
        <p
          className={cn(
            "text-neutral-text max-w-2xl leading-relaxed",
            isCenter ? "mx-auto" : undefined,
            descriptionClassName
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
