export const siteName = "Stotra Dhwani";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/library", label: "Shlokas" },
  { href: "/classes", label: "Classes" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerQuickLinks = [
  { href: "/library", label: "Shloka Library" },
  { href: "/classes", label: "Classes" },
  { href: "/join", label: "Join Class" },
  { href: "/about", label: "About Us" },
] as const;

export const footerContact = {
  phoneLabel: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  emailLabel: "info@stotradhwani.com",
  emailHref: "mailto:info@stotradhwani.com",
  location: "Chennai, Tamil Nadu, India",
};

export const footerSocialLinks = [
  {
    href: "https://www.youtube.com/",
    label: "YouTube",
    icon: "play_circle",
  },
  {
    href: "https://wa.me/919876543210",
    label: "WhatsApp",
    icon: "chat",
  },
  {
    href: "mailto:info@stotradhwani.com",
    label: "Email",
    icon: "mail",
  },
] as const;
