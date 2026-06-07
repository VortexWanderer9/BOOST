"use client";

import { Zap, Instagram, Twitter, Youtube, Music2 } from "lucide-react";
import {
  FOOTER_LINKS,
  NAV_LINKS,
  SITE_NAME,
  SOCIAL_LINKS,
} from "@/lib/constants";

const socialIcons: Record<string, React.ReactNode> = {
  Instagram: <Instagram className="h-5 w-5" />,
  Twitter: <Twitter className="h-5 w-5" />,
  Youtube: <Youtube className="h-5 w-5" />,
  Music2: <Music2 className="h-5 w-5" />,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-boost-dark">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-boost-green/10">
                <Zap className="h-5 w-5 text-boost-green" aria-hidden="true" />
              </div>
              <span className="font-display text-xl font-bold tracking-wider">
                {SITE_NAME}
              </span>
            </a>
            <p className="mt-4 text-sm text-white/50 leading-relaxed">
              Premium energy drinks engineered for peak performance. Clean
              energy, sharp focus, zero crash.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg glass glass-hover text-white/60 transition-colors hover:text-boost-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-boost-green"
                  aria-label={`Follow us on ${social.label}`}
                >
                  {socialIcons[social.icon]}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-boost-green"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/50 transition-colors hover:text-boost-green"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Stay Charged
            </h3>
            <p className="mt-4 text-sm text-white/50">
              Get exclusive drops, athlete stories, and performance tips.
            </p>
            <form className="mt-4 flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="you@email.com"
                className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:border-boost-green/50 focus:outline-none focus:ring-2 focus:ring-boost-green/20"
              />
              <button
                type="submit"
                className="rounded-lg bg-boost-green px-4 py-2.5 text-sm font-semibold text-boost-black transition-colors hover:bg-boost-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-boost-green"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-white/40">
            &copy; {currentYear} {SITE_NAME} Energy. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            Fuel Your Peak Performance
          </p>
        </div>
      </div>
    </footer>
  );
}
