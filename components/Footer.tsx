import Link from "next/link";
import { PRODUCT_NAME, NOTION_TEMPLATE_URL, SOCIAL_LINKS } from "@/lib/config";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "#product", label: "Product" },
  { href: "#journey", label: "Journey" },
  { href: "https://www.instagram.com/ti.groups?igsh=bXJ3YWp4bGppc3k3", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12" role="contentinfo">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div className="flex flex-col gap-3">
            <span className="text-white font-bold text-lg tracking-tight">
              {PRODUCT_NAME}
            </span>
            <p className="text-sm text-zinc-600 leading-relaxed">
              Built from experience.
              <br />
              Designed for hackers.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <h3 className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-4">
              Links
            </h3>
            <ul className="flex flex-col gap-2" role="list">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-500 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={NOTION_TEMPLATE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-500 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded"
                >
                  Get HACKED V1
                </a>
              </li>
            </ul>
          </nav>

          {/* Social */}
          <nav aria-label="Social media links">
            <h3 className="text-xs font-semibold tracking-widest text-zinc-500 uppercase mb-4">
              Follow
            </h3>
            <ul className="flex flex-col gap-2" role="list">
              <li>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-500 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-zinc-500 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-zinc-900 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-xs text-zinc-700">
            &copy; {year} {PRODUCT_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-zinc-700">
            Built by the builders.
          </p>
        </div>
      </div>
    </footer>
  );
}
