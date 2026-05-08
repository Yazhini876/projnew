"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, siteName } from "@/content/site";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-inverse-surface shadow-md top-0 z-50 fixed w-full">
      <div className="flex justify-between items-center w-full max-w-container-max mx-auto px-gutter py-3 md:py-4 min-h-[60px]">
        <Link href="/" className="font-headline-lg text-headline-lg text-on-primary uppercase tracking-wider shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed rounded-sm">
          {siteName}
        </Link>

        <div className="flex items-center gap-2 md:gap-4">
          <nav className="hidden md:flex gap-stack-md items-center">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "font-body-md text-body-md text-secondary-fixed transition-colors duration-300 relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-secondary-fixed"
                      : "font-body-md text-body-md text-on-primary opacity-80 hover:opacity-100 hover:text-secondary-fixed transition-colors duration-300"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/join"
            className="hidden md:inline-flex bg-secondary-fixed text-on-secondary-fixed px-stack-sm py-2 rounded-full font-label-sm uppercase tracking-wider active:scale-95 transition-transform hover:bg-on-primary-fixed-variant focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed"
          >
            Join Class
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
