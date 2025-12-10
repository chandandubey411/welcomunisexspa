import React from "react";
import logo from '../assets/images/logouni.png'

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Pricing & Packages", href: "/pricing" },
  { name: "Gallery & Ambiance", href: "/gallery" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com/welcomeunisexspa", icon: InstagramIcon },
  { name: "Facebook", href: "https://facebook.com/welcomeunisexspa", icon: FacebookIcon },
  { name: "WhatsApp", href: "https://wa.me/9198XXXXXXXX", icon: WhatsAppIcon },
  { name: "Google Maps", href: "https://maps.google.com/?q=Welcome+Unisex+Spa+Vasundhara", icon: MapPinIcon },
];

export default function Footer() {
  return (
    <footer className="bg-teal-900 text-offwhite mt-3">
      <div className="mx-auto max-w-7xl px-4 py-10">
        {/* Top row */}
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Welcome Unisex Spa logo"
              className="h-9 w-auto"
            />
            <div className="leading-tight">
              <p className="text-lg font-semibold">Welcome Unisex Spa</p>
              <p className="text-sm opacity-80">Relax. Rejuvenate. Revive.</p>
            </div>
          </div>

          {/* Nav */}
          <nav aria-label="Footer Navigation" className="order-last md:order-none">
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="transition hover:text-sage focus:outline-none focus-visible:ring-2 focus-visible:ring-sage/70 rounded-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                aria-label={name}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-offwhite/10 transition hover:bg-offwhite/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage/70"
              >
                <Icon className="h-5 w-5 text-offwhite" />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <hr className="my-8 border-sage/40" />

        {/* Bottom row */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs opacity-90 md:flex-row">
          <p>© {new Date().getFullYear()} Welcome Unisex Spa. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="/privacy" className="hover:text-sage transition">Privacy Policy</a>
            <span aria-hidden="true">•</span>
            <a href="/terms" className="hover:text-sage transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* --- Icons (inline SVG components) --- */
function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props} aria-hidden="true">
      <path
        d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props} aria-hidden="true">
      <path
        d="M14 9h3V6h-3a3 3 0 0 0-3 3v3H8v3h3v6h3v-6h3l1-3h-4V9a1 1 0 0 1 1-1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props} aria-hidden="true">
      <path
        d="M4 20l1.3-3.8A8 8 0 1 1 12 20a7.9 7.9 0 0 1-3.8-1L4 20Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M15.5 13.5c-.3.7-1.5 1.2-2.1 1.1-1.6-.3-3.5-2-4.1-3.2-.3-.7-.1-1.6.6-1.9.2-.1.3 0 .5.2l.9 1c.1.2.1.4-.1.6-.2.2-.5.5-.4.7.2.7 1.3 1.8 2.1 2 .2.1.5-.2.7-.4.2-.2.4-.2.6-.1l1 .6c.2.1.3.3.3.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function MapPinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props} aria-hidden="true">
      <path
        d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
