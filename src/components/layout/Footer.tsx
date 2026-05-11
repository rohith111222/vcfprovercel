import Link from "next/link";
import { SITE_CONFIG } from "@/lib/utils";

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22.23 5.924c-.736.326-1.527.547-2.357.646a4.11 4.11 0 001.804-2.27 8.207 8.207 0 01-2.606.996A4.096 4.096 0 0016.077 4c-2.266 0-4.103 1.837-4.103 4.103 0 .322.036.635.106.935C8.67 8.867 5.647 7.234 3.623 4.751a4.09 4.09 0 00-.556 2.063c0 1.424.724 2.679 1.825 3.415a4.1 4.1 0 01-1.859-.513v.052c0 1.988 1.414 3.647 3.292 4.023a4.12 4.12 0 01-1.853.07c.522 1.63 2.038 2.816 3.833 2.85A8.233 8.233 0 011.93 18.41c1.816 1.164 3.973 1.843 6.29 1.843 7.547 0 11.675-6.252 11.675-11.675 0-.178-.004-.355-.012-.531A8.332 8.332 0 0022.23 5.924z" />
  </svg>
);

const InstagramIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 4.622c2.403 0 2.688.009 3.637.052.877.04 1.354.187 1.671.31.42.163.72.358 1.035.673.315.315.51.615.673 1.035.123.317.27.794.31 1.671C19.37 9.312 19.378 9.597 19.378 12s-.009 2.688-.052 3.637c-.04.877-.187 1.354-.31 1.671a2.74 2.74 0 01-.673 1.035 2.74 2.74 0 01-1.035.673c-.317.123-.794.27-1.671.31C14.688 19.37 14.403 19.378 12 19.378s-2.688-.009-3.637-.052c-.877-.04-1.354-.187-1.671-.31a2.74 2.74 0 01-1.035-.673 2.74 2.74 0 01-.673-1.035c-.123-.317-.27-.794-.31-1.671C4.631 14.688 4.622 14.403 4.622 12s.009-2.688.052-3.637c.04-.877.187-1.354.31-1.671a2.74 2.74 0 01.673-1.035 2.74 2.74 0 011.035-.673c.317-.123.794-.27 1.671-.31C9.312 4.631 9.597 4.622 12 4.622M12 3C9.556 3 9.249 3.01 8.289 3.054 7.331 3.098 6.677 3.25 6.105 3.472a4.61 4.61 0 00-1.594 1.038A4.61 4.61 0 003.472 6.105C3.25 6.677 3.098 7.331 3.054 8.289 3.01 9.249 3 9.556 3 12c0 2.444.01 2.751.054 3.711.044.958.196 1.612.418 2.185a4.617 4.617 0 001.038 1.594A4.617 4.617 0 006.105 20.528c.572.222 1.227.375 2.185.418C9.249 20.99 9.556 21 12 21s2.751-.01 3.711-.054c.958-.044 1.612-.196 2.185-.418a4.617 4.617 0 001.594-1.038 4.617 4.617 0 001.038-1.594c.222-.572.375-1.227.418-2.185C20.99 14.751 21 14.444 21 12s-.01-2.751-.054-3.711c-.044-.958-.196-1.612-.418-2.185a4.617 4.617 0 00-1.038-1.594A4.617 4.617 0 0017.895 3.472C17.323 3.25 16.669 3.098 15.711 3.054 14.751 3.01 14.444 3 12 3zm0 4.378a4.622 4.622 0 100 9.244 4.622 4.622 0 000-9.244zM12 15a3 3 0 110-6 3 3 0 010 6zm4.804-8.884a1.08 1.08 0 100 2.16 1.08 1.08 0 000-2.16z" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.5 2 2 6.5 2 12c0 5 3.7 9.1 8.4 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7C18.3 21.1 22 17 22 12c0-5.5-4.5-10-10-10z" />
  </svg>
);

const footerAbout = [
  { label: "Why I write", href: "#" },
  { label: "My Experience", href: "#" },
  { label: "My Journey", href: "#" },
  { label: "My Goals", href: "#" },
];

const footerResources = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "#" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export function Footer() {
  return (
    <footer className="border-t border-[rgba(255,255,255,0.06)] bg-[#0c0c0c]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-16 border-b border-[rgba(255,255,255,0.06)]">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-lg font-medium text-[#f0ece4] mb-3">
              Daily News Blog
            </h3>
            <p className="text-sm text-[#555] leading-relaxed mb-6">
              Sed ut perspiciatis unde omnis iste natus voluptatem fringilla tempor dignissim at,
              pretium et arcu natus voluptatem fringilla.
            </p>
            <div className="flex items-center gap-3">
              {[
                { icon: <TwitterIcon />, href: "#", label: "Twitter" },
                { icon: <InstagramIcon />, href: "#", label: "Instagram" },
                { icon: <FacebookIcon />, href: "#", label: "Facebook" },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-[rgba(255,255,255,0.08)] text-[#555] hover:text-[#ecb221] hover:border-[#ecb221] transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: About */}
          <div>
            <h4 className="font-display text-sm font-medium uppercase tracking-widest text-[#888] mb-4">
              About
            </h4>
            <ul className="space-y-2.5">
              {footerAbout.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-[#555] hover:text-[#f0ece4] transition-colors duration-300 link-hover"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div>
            <h4 className="font-display text-sm font-medium uppercase tracking-widest text-[#888] mb-4">
              Resources
            </h4>
            <ul className="space-y-2.5">
              {footerResources.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-[#555] hover:text-[#f0ece4] transition-colors duration-300 link-hover"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Address */}
          <div>
            <h4 className="font-display text-sm font-medium uppercase tracking-widest text-[#888] mb-4">
              Address
            </h4>
            <address className="not-italic text-sm text-[#555] leading-relaxed space-y-1">
              <p>{SITE_CONFIG.address.street}</p>
              <p>{SITE_CONFIG.address.city}</p>
              <p>{SITE_CONFIG.address.region}</p>
              <br />
              <p>{SITE_CONFIG.address.country}</p>
            </address>
          </div>
        </div>

        {/* Copyright */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#444]">
            Copyright 2025 | VCF Pro
          </p>
          <Link
            href="/admin/login"
            className="text-xs text-[#333] hover:text-[#555] transition-colors duration-300"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
