import { Link } from "react-router-dom";
import {
  ArrowRight,
  Phone,
  Github,
  Linkedin,
  Twitter,
  Youtube,
  Heart,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative mt-20 bg-stone-900 text-stone-300">
      {/* Subtle Top Blur & Dissolve (Very compact spread, zero hard border line) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-5 sm:h-6 z-10 backdrop-blur-[3px] [mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-px h-5 sm:h-6 z-10 bg-[linear-gradient(to_bottom,#eceae4_0%,#eceae4_10%,rgba(236,234,228,0.65)_40%,rgba(236,234,228,0.18)_75%,transparent_100%)] dark:bg-[linear-gradient(to_bottom,#0b0f14_0%,#0b0f14_10%,rgba(11,15,20,0.68)_40%,rgba(11,15,20,0.2)_75%,transparent_100%)]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Navigation Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-stone-800">
          {/* Brand Col */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-serif font-bold tracking-tight text-white">
                NewSvent
              </span>
              <span className="text-xs font-sans font-medium uppercase tracking-widest text-emerald-400">
                Journal.
              </span>
            </div>
            <p className="text-xs text-stone-400 max-w-sm leading-relaxed">
              An independent tech and engineering editorial curating breakthrough
              discoveries across Quantum Computing, Accessible Web Systems, and
              Modern Frontend Architecture.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-stone-800 hover:bg-emerald-900/60 text-stone-300 hover:text-emerald-300 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-stone-800 hover:bg-emerald-900/60 text-stone-300 hover:text-emerald-300 transition-colors"
                title="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-stone-800 hover:bg-emerald-900/60 text-stone-300 hover:text-emerald-300 transition-colors"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-stone-800 hover:bg-emerald-900/60 text-stone-300 hover:text-emerald-300 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Company / About */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-stone-400 font-semibold">
              Editorial Desk
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link
                  to="/about"
                  className="hover:text-emerald-400 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/write"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Submit an Article
                </Link>
              </li>
              <li>
                <a
                  href="#accessibility"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Accessibility Charter
                </a>
              </li>
              <li>
                <a
                  href="#privacy"
                  className="hover:text-emerald-400 transition-colors"
                >
                  Privacy &amp; Terms
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-stone-400 font-semibold">
              Direct Contact
            </h4>
            <div className="space-y-2 text-xs">
              <p className="text-stone-400">
                Have an inquiry or editorial tip?
              </p>
              <div className="flex items-center gap-2 text-emerald-400 font-mono">
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span>+91 7304768647</span>
              </div>
              <Link
                to="/contact"
                className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium rounded-lg transition-colors"
              >
                <span>Get in touch</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-400 gap-4">
          <p>
            © 2026 NewSvent Blog. Designed &amp; Engineered by{" "}
            <strong className="text-stone-300 font-medium">Arya Shewde</strong>.
            All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-[11px] font-mono text-stone-400">
            <span>Built with precision &amp; care</span>
            <Heart className="w-3 h-3 text-emerald-500 fill-current inline mx-1" />
            <span>for modern web explorers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
