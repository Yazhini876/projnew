import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-inverse-surface shadow-md docked full-width top-0 z-50 fixed w-full">
      <div className="flex justify-between items-center w-full max-w-container-max mx-auto px-gutter py-4">
        <Link href="/" className="font-headline-lg text-headline-lg text-on-primary uppercase tracking-wider">
          Stotra Dhwani
        </Link>
        <nav className="hidden md:flex gap-stack-md items-center">
          <Link
            className="font-body-md text-body-md text-on-primary opacity-80 hover:opacity-100 hover:text-secondary-fixed transition-colors duration-300"
            href="/"
          >
            Home
          </Link>
          <Link
            className="font-body-md text-body-md text-on-primary opacity-80 hover:opacity-100 hover:text-secondary-fixed transition-colors duration-300"
            href="/library"
          >
            Shlokas
          </Link>
          <Link
            className="font-body-md text-body-md text-on-primary opacity-80 hover:opacity-100 hover:text-secondary-fixed transition-colors duration-300"
            href="/classes"
          >
            Classes
          </Link>
          <Link
            className="font-body-md text-body-md text-on-primary opacity-80 hover:opacity-100 hover:text-secondary-fixed transition-colors duration-300"
            href="/about"
          >
            About Us
          </Link>
          <Link
            className="font-body-md text-body-md text-on-primary opacity-80 hover:opacity-100 hover:text-secondary-fixed transition-colors duration-300"
            href="/contact"
          >
            Contact
          </Link>
        </nav>
        <Link href="/join" className="bg-secondary-fixed text-on-secondary-fixed px-stack-sm py-2 rounded-full font-label-sm uppercase tracking-wider scale-98 active:scale-95 transition-transform hover:bg-on-primary-fixed-variant">
          Join Class
        </Link>
      </div>
    </header>
  );
}
