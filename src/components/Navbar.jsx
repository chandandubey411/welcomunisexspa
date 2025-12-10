import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../assets/images/logouni.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);

  const linkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-md text-base md:text-lg font-semibold transition
     ${isActive ? "bg-[#BDBA8D] text-[#004D40]" : "text-white hover:text-[#BDBA8D]"}`;

  return (
    <header className="bg-[#004D40] text-white">
      <div className="mx-auto  px-4">
        {/* Top bar */}
        <div className="flex items-center justify-between py-3">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <img src={logo} alt="Welcome Unisex Spa logo" className="h-12 w-12 rounded-full md:h-16 md:w-16" />
            <p className="text-xl font-semibold md:text-2xl">Welcome Unisex Spa</p>
          </div>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-10 text-lg font-bold md:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass} onClick={close}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA (desktop) */}
          <div className="hidden md:block">
            <a
              href="https://wa.me/919266808800"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-[#BDBA8D] px-4 py-2 text-xl font-semibold text-[#004D40] transition hover:bg-[#004D40] hover:text-[#F9F7F3] border border-[#BDBA8D]"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex items-center justify-center rounded-md p-2 text-white outline-none ring-offset-2 transition hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white md:hidden"
          >
            {/* Icon */}
            <span className="sr-only">Toggle menu</span>
            {open ? (
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="2" strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeWidth="2" strokeLinecap="round" d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        id="mobile-menu"
        className={`md:hidden transition-[max-height,opacity] duration-300 ease-out overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="space-y-1 border-t border-white/15 px-4 pb-4 pt-3">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass} onClick={close}>
              {l.label}
            </NavLink>
          ))}
          <a
            href="https://wa.me/919266808800"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block rounded-md bg-[#BDBA8D] px-4 py-2 text-center text-base font-semibold text-[#004D40] transition hover:bg-[#004D40] hover:text-[#F9F7F3] border border-[#BDBA8D]"
          >
            Contact Us
          </a>
        </div>
      </div>
    </header>
  );
}
