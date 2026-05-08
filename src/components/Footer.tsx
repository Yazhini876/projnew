import Link from "next/link";
import {
  footerContact,
  footerQuickLinks,
  footerSocialLinks,
  siteName,
} from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-inverse-surface border-t border-outline-variant text-on-primary">
      <div className="max-w-container-max mx-auto px-gutter py-stack-lg flex flex-col md:flex-row justify-between gap-stack-md">
        <div className="flex flex-col gap-4">
          <div className="font-headline-md text-headline-md text-on-primary">{siteName}</div>
          <p className="opacity-70 max-w-sm font-body-md text-body-md">Learn · Chant · Experience Divinity. Preserving sacred sounds for generations to come.</p>
          <div className="flex gap-2 mt-2">
            {footerSocialLinks.map((link) => (
              <Link
                key={link.href}
                aria-label={link.label}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-on-primary opacity-70 hover:opacity-100 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed"
                href={link.href}
              >
                <span className="material-symbols-outlined">{link.icon}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 gap-stack-lg">
          <div className="flex flex-col gap-2">
            <h5 className="font-label-sm uppercase mb-2 text-secondary-fixed">Quick Links</h5>
            {footerQuickLinks.map((link) => (
              <Link
                key={link.href}
                className="font-body-md text-body-md text-on-primary opacity-70 hover:opacity-100 hover:text-secondary-fixed transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed rounded-sm"
                href={link.href}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2">
            <h5 className="font-label-sm uppercase mb-2 text-secondary-fixed">Contact Us</h5>
            <Link
              className="font-body-md text-body-md text-on-primary opacity-70 flex items-center gap-2 hover:opacity-100 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed rounded-sm"
              href={footerContact.phoneHref}
            >
              <span className="material-symbols-outlined text-sm">call</span>
              {footerContact.phoneLabel}
            </Link>
            <Link
              className="font-body-md text-body-md text-on-primary opacity-70 flex items-center gap-2 hover:opacity-100 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-fixed rounded-sm"
              href={footerContact.emailHref}
            >
              <span className="material-symbols-outlined text-sm">mail</span>
              {footerContact.emailLabel}
            </Link>
            <p className="font-body-md text-body-md text-on-primary opacity-70 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">location_on</span>
              {footerContact.location}
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 max-w-container-max mx-auto px-gutter py-6 flex flex-col md:flex-row justify-between items-center text-sm opacity-50">
        <p className="">© 2026 {siteName}. All Rights Reserved.</p>
        <p className="mt-4 md:mt-0">Public devotional learning platform.</p>
      </div>
    </footer>
  );
}
