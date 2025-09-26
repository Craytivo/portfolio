"use client";

type Blob = { className?: string };

export type BackgroundBlobsProps = {
  variant?: "default" | "portfolio" | "about" | "caseStudy" | "subtle";
};

export default function BackgroundBlobs({ variant = "default" }: BackgroundBlobsProps) {
  const presets: Record<string, Blob[]> = {
    default: [
      { className: "absolute top-40 left-10 w-96 h-96 bg-brand/10 rounded-full blur-3xl" },
      { className: "absolute top-[60%] right-10 w-[32rem] h-[32rem] bg-accent/10 rounded-full blur-3xl" },
      { className: "absolute bottom-0 left-1/3 w-80 h-80 bg-brand/5 rounded-full blur-3xl" },
    ],
    subtle: [
      { className: "absolute top-36 left-8 w-72 h-72 bg-brand/5 rounded-full blur-2xl" },
      { className: "absolute top-1/2 right-6 w-[22rem] h-[22rem] bg-accent/5 rounded-full blur-2xl" },
    ],
    portfolio: [
      { className: "absolute top-40 left-10 w-96 h-96 bg-brand/10 rounded-full blur-3xl" },
      { className: "absolute top-[60%] right-10 w-[32rem] h-[32rem] bg-accent/10 rounded-full blur-3xl" },
      { className: "absolute bottom-0 left-1/3 w-80 h-80 bg-brand/5 rounded-full blur-3xl" },
    ],
    about: [
      { className: "absolute top-40 left-10 w-96 h-96 bg-brand/10 rounded-full blur-3xl" },
      { className: "absolute top-[60%] right-10 w-[32rem] h-[32rem] bg-accent/10 rounded-full blur-3xl" },
      { className: "absolute bottom-0 left-1/3 w-80 h-80 bg-brand/5 rounded-full blur-3xl" },
    ],
    caseStudy: [
      { className: "absolute -top-10 -left-10 w-[28rem] h-[28rem] bg-brand/10 rounded-full blur-3xl" },
      { className: "absolute top-1/3 right-0 w-[36rem] h-[36rem] bg-accent/10 rounded-full blur-3xl" },
  { className: "absolute bottom-[-4rem] left-1/2 -translate-x-1/2 w-[26rem] h-[26rem] bg-accent/10 rounded-full blur-3xl" },
    ],
  };
  return (
    <>
      {presets[variant].map((b, i) => (
        <div key={i} className={b.className} />
      ))}
    </>
  );
}
