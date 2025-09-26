import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full border-t border-neutral-light bg-neutral-surface py-8">
      <div className="mx-auto max-w-6xl flex flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        {/* Left - Logo and Copyright */}
        <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4 sm:items-center">
          <Image
            src="/images/logos/logo.png"
            alt="MyPortfolio Logo"
            width={64}
            height={64}
            className="h-16 w-auto"
          />
          <p className="text-sm text-neutral-text text-center sm:text-left">
            © {new Date().getFullYear()} Craytivo Studio. All rights reserved.
          </p>
        </div>

        {/* Right */}
        <div className="flex gap-6 text-sm font-medium text-neutral-dark">
          <a
            href="mailto:craytivo@gmail.com"
            className="hover:text-brand transition-colors"
          >
            Email
          </a>
          <a
            href="https://github.com/Craytivo"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
