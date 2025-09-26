"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [pricingDropdownOpen, setPricingDropdownOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/portfolio", label: "Portfolio" },
    { 
      href: "/pricing", 
      label: "Pricing", 
      dropdown: [
        { href: "/pricing", label: "Pricing Plans" },
        { href: "/services", label: "Services" }
      ]
    },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact", highlight: true },
  ];

  return (
  <header className="fixed top-0 z-[999] w-full bg-neutral-surface/90 backdrop-blur-lg border-b border-neutral-light shadow-lg">
  <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-2">
        {/* Logo */}
  <Link href="/" className="flex items-center group shrink min-w-0">
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand/20 to-brand/5 rounded-lg blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <Image
              src="/images/logos/logo.png"
              alt="Craytivo Studio Logo"
              width={180}
              height={180}
              className="relative max-h-10 sm:max-h-12 w-auto group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 font-body text-sm">
          {navLinks.map((link) =>
            link.highlight ? (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-5 py-2 rounded-full font-medium shadow-lg transition-all duration-300 transform hover:scale-105 ${
                    pathname === link.href
                      ? "bg-gradient-to-r from-brand to-brand/70 text-neutral-contrast shadow-xl"
                      : "bg-gradient-to-r from-brand to-brand/70 text-neutral-contrast hover:from-brand/90 hover:to-brand/60 hover:shadow-xl"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ) : link.dropdown ? (
              <li key={link.href} className="relative group">
                <button
                  onClick={() => setPricingDropdownOpen(!pricingDropdownOpen)}
                  onMouseEnter={() => setPricingDropdownOpen(true)}
                  className={`font-medium transition-all duration-300 px-2 py-1 rounded-md relative flex items-center gap-1 ${
                    pathname === link.href || pathname === '/services'
                      ? "text-brand bg-brand/10"
                      : "text-neutral-dark hover:text-brand hover:bg-brand/10"
                  }`}
                >
                  {link.label}
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${pricingDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Dropdown Menu */}
                <AnimatePresence>
                  {pricingDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      onMouseLeave={() => setPricingDropdownOpen(false)}
                      className="absolute top-full left-0 mt-3 w-48 bg-neutral-surface/90 backdrop-blur-sm border border-neutral-light rounded-lg shadow-xl py-3 z-50"
                    >
                      {link.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.href}
                          href={dropdownItem.href}
                          className={`block px-4 py-2 text-sm font-medium transition-colors bg-neutral-surface/90 ${
                            pathname === dropdownItem.href
                              ? "text-brand"
                              : "text-neutral-dark hover:text-brand"
                          }`}
                          onClick={() => setPricingDropdownOpen(false)}
                        >
                          {dropdownItem.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ) : (
              <li key={link.href} className="relative group">
                <Link
                  href={link.href}
                  className={`font-medium transition-all duration-300 px-2 py-1 rounded-md relative ${
                    pathname === link.href
                      ? "text-brand bg-brand/10"
                      : "text-neutral-dark hover:text-brand hover:bg-brand/10"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        {/* Mobile Toggle */}
        <motion.button
          className={`md:hidden inline-flex items-center justify-center ml-auto z-50 p-2.5 rounded-md transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-contrast flex-none pointer-events-auto ${open ? "" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          {open ? (
            <X className={`w-7 h-7 stroke-[2.5] text-navy transition-transform transition-colors duration-300 ${open ? "rotate-90 scale-110" : ""}`} />
          ) : (
            <Menu className={`w-7 h-7 stroke-[2.5] text-brand transition-transform transition-colors duration-300 ${open ? "rotate-90 scale-110" : ""}`} />
          )}
        </motion.button>
      </nav>

      {/* Mobile Menu with Animation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            id="mobile-menu"
            className="md:hidden bg-neutral-surface border-t border-neutral-light shadow-lg"
          >
            <ul className="flex flex-col gap-4 px-6 py-6 font-body text-neutral-dark">
              {navLinks.map((link) =>
                link.highlight ? (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block px-5 py-2 rounded-full font-medium text-center transition-colors ${
                        pathname === link.href
                          ? "bg-navy text-neutral-contrast"
                          : "bg-accent text-neutral-contrast hover:bg-navy"
                      }`}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ) : link.dropdown ? (
                  <li key={link.href}>
                    <div className="space-y-2">
                      <span className="block font-medium text-neutral-dark">
                        {link.label}
                      </span>
                      <div className="pl-4 space-y-2">
                        {link.dropdown.map((dropdownItem) => (
                          <Link
                            key={dropdownItem.href}
                            href={dropdownItem.href}
                            className={`block font-medium transition-colors text-sm ${
                              pathname === dropdownItem.href
                                ? "text-brand"
                                : "hover:text-brand text-neutral-dark"
                            }`}
                            onClick={() => setOpen(false)}
                          >
                            {dropdownItem.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </li>
                ) : (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block font-medium transition-colors ${
                        pathname === link.href
                          ? "text-brand"
                          : "hover:text-brand text-neutral-dark"
                      }`}
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
