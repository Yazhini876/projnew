"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/content/site";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        onClick={() => setIsOpen((prev) => !prev)}
        className="md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-on-primary hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed"
      >
        <span className="material-symbols-outlined">
          {isOpen ? "close" : "menu"}
        </span>
      </button>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-[64px] z-40 bg-inverse-surface/98 backdrop-blur-md flex flex-col md:hidden"
          onClick={closeMenu}
        >
          <nav
            className="flex flex-col p-gutter gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "px-4 py-3 rounded-xl bg-white/10 text-secondary-fixed font-body-md text-body-md transition-colors"
                      : "px-4 py-3 rounded-xl text-on-primary opacity-90 hover:opacity-100 hover:bg-white/5 font-body-md text-body-md transition-colors"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-4 pt-4 border-t border-white/10">
              <Link
                href="/join"
                onClick={closeMenu}
                className="block w-full text-center bg-secondary-fixed text-on-secondary-fixed px-stack-sm py-3 rounded-full font-label-sm uppercase tracking-wider hover:brightness-110 transition-all"
              >
                Join Class
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
