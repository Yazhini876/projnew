import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-inverse-surface border-t border-outline-variant text-on-primary">
      <div className="max-w-container-max mx-auto px-gutter py-stack-lg flex flex-col md:flex-row justify-between gap-stack-md">
        <div className="flex flex-col gap-4">
          <div className="font-headline-md text-headline-md text-on-primary">Stotra Dhwani</div>
          <p className="opacity-70 max-w-sm font-body-md text-body-md">Learn · Chant · Experience Divinity. Preserving sacred sounds for generations to come.</p>
          <div className="flex gap-4 mt-2">
            <Link className="text-on-primary opacity-70 hover:opacity-100 transition-all duration-300" href="#">
              <span className="material-symbols-outlined">play_circle</span>
            </Link>
            <Link className="text-on-primary opacity-70 hover:opacity-100 transition-all duration-300" href="#">
              <span className="material-symbols-outlined">social_leaderboard</span>
            </Link>
            <Link className="text-on-primary opacity-70 hover:opacity-100 transition-all duration-300" href="#">
              <span className="material-symbols-outlined">photo_camera</span>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-2 gap-stack-lg">
          <div className="flex flex-col gap-2">
            <h5 className="font-label-sm uppercase mb-2 text-secondary-fixed">Quick Links</h5>
            <Link className="font-body-md text-body-md text-on-primary opacity-70 hover:opacity-100 hover:text-secondary-fixed transition-all duration-300" href="/library">Shloka Library</Link>
            <Link className="font-body-md text-body-md text-on-primary opacity-70 hover:opacity-100 hover:text-secondary-fixed transition-all duration-300" href="/classes">Classes</Link>
            <Link className="font-body-md text-body-md text-on-primary opacity-70 hover:opacity-100 hover:text-secondary-fixed transition-all duration-300" href="/events">Events</Link>
            <Link className="font-body-md text-body-md text-on-primary opacity-70 hover:opacity-100 hover:text-secondary-fixed transition-all duration-300" href="/resources">Resources</Link>
          </div>
          <div className="flex flex-col gap-2">
            <h5 className="font-label-sm uppercase mb-2 text-secondary-fixed">Contact Us</h5>
            <p className="font-body-md text-body-md text-on-primary opacity-70 flex items-center gap-2"><span className="material-symbols-outlined text-sm">call</span> +91 98765 43210</p>
            <p className="font-body-md text-body-md text-on-primary opacity-70 flex items-center gap-2"><span className="material-symbols-outlined text-sm">mail</span> info@stotradhwani.com</p>
            <p className="font-body-md text-body-md text-on-primary opacity-70 flex items-center gap-2"><span className="material-symbols-outlined text-sm">location_on</span> Chennai, Tamil Nadu, India</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 max-w-container-max mx-auto px-gutter py-6 flex flex-col md:flex-row justify-between items-center text-sm opacity-50">
        <p className="">© 2024 Stotra Dhwani. All Rights Reserved.</p>
        <div className="flex gap-stack-sm mt-4 md:mt-0">
          <Link className="hover:text-secondary-fixed" href="#">Privacy Policy</Link>
          <Link className="hover:text-secondary-fixed" href="#">Terms of Use</Link>
        </div>
      </div>
    </footer>
  );
}
