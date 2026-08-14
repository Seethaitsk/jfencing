import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-[#080808] text-gray-400 pt-16 lg:pt-20 pb-12 px-4 sm:px-6 md:px-8 border-t border-white/10 relative overflow-hidden">
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-orange/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Contact Bar: 3 Interactive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 pb-14 border-b border-white/10">
          <a
            href={`tel:${siteConfig.phone.replace(/[^0-9+]/g, "")}`}
            className="group p-5 sm:p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-brand-orange/40 transition-all duration-300 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-orange/15 text-brand-orange group-hover:bg-brand-orange group-hover:text-white flex items-center justify-center text-lg transition-colors shrink-0">
              <i className="fas fa-phone-volume" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-gray-500 block mb-0.5">
                Call Our Specialists
              </span>
              <span className="text-white font-extrabold text-base sm:text-lg group-hover:text-brand-orange transition-colors">
                {siteConfig.phone}
              </span>
            </div>
          </a>

          <div className="group p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 transition-all duration-300 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-orange/15 text-brand-orange flex items-center justify-center text-lg shrink-0">
              <i className="fas fa-location-dot" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-gray-500 block mb-0.5">
                Main Office & Operations
              </span>
              <span className="text-white font-bold text-sm sm:text-base leading-snug">
                {siteConfig.address}
              </span>
            </div>
          </div>

          <a
            href={`mailto:${siteConfig.email}`}
            className="group p-5 sm:p-6 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/10 hover:border-brand-orange/40 transition-all duration-300 flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-orange/15 text-brand-orange group-hover:bg-brand-orange group-hover:text-white flex items-center justify-center text-lg transition-colors shrink-0">
              <i className="fas fa-envelope-open-text" />
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider font-bold text-gray-500 block mb-0.5">
                Official Inquiries
              </span>
              <span className="text-white font-extrabold text-base sm:text-lg group-hover:text-brand-orange transition-colors">
                {siteConfig.email}
              </span>
            </div>
          </a>
        </div>

        {/* Main Footer 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 py-14 border-b border-white/10">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-flex items-center gap-3 mb-5 group">
                <div className="w-10 h-10 rounded-xl bg-brand-orange flex items-center justify-center text-white text-lg shadow-lg shadow-brand-orange/30 group-hover:scale-105 transition-transform">
                  <i className="fas fa-shield-halved" />
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black tracking-tight text-white leading-none">
                    Jfencing
                  </span>
                  <span className="text-[10px] uppercase tracking-widest text-brand-orange font-extrabold mt-0.5">
                    Architectural Security
                  </span>
                </div>
              </Link>
              <p className="text-sm leading-relaxed text-gray-400 mb-6 max-w-sm">
                Setting the benchmark in premium residential perimeter fences, heavy-duty commercial security barriers, and custom smart gate installations across Chennai & Tamil Nadu.
              </p>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 mb-6 text-xs text-gray-300 font-semibold">
                <i className="fas fa-star text-amber-400 text-xs" />
                <span>4.9 / 5 Rating from 450+ Verified Client Projects</span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-white/[0.05] hover:bg-emerald-600 text-gray-300 hover:text-white transition-all flex items-center justify-center text-base border border-white/10 hover:border-emerald-500"
                  aria-label="WhatsApp"
                >
                  <i className="fab fa-whatsapp" />
                </a>
                <a
                  href={siteConfig.socials.facebook}
                  className="w-10 h-10 rounded-xl bg-white/[0.05] hover:bg-brand-orange text-gray-300 hover:text-white transition-all flex items-center justify-center text-sm border border-white/10 hover:border-brand-orange"
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f" />
                </a>
                <a
                  href={siteConfig.socials.instagram}
                  className="w-10 h-10 rounded-xl bg-white/[0.05] hover:bg-brand-orange text-gray-300 hover:text-white transition-all flex items-center justify-center text-sm border border-white/10 hover:border-brand-orange"
                  aria-label="Instagram"
                >
                  <i className="fab fa-instagram" />
                </a>
                <a
                  href={siteConfig.socials.linkedin}
                  className="w-10 h-10 rounded-xl bg-white/[0.05] hover:bg-brand-orange text-gray-300 hover:text-white transition-all flex items-center justify-center text-sm border border-white/10 hover:border-brand-orange"
                  aria-label="LinkedIn"
                >
                  <i className="fab fa-linkedin-in" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-extrabold mb-5 uppercase tracking-wider text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-orange" />
              Quick Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="hover:text-brand-orange transition-colors flex items-center gap-2.5 group">
                  <i className="fas fa-angle-right text-brand-orange text-xs group-hover:translate-x-1 transition-transform" />
                  About Our Company
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-orange transition-colors flex items-center gap-2.5 group">
                  <i className="fas fa-angle-right text-brand-orange text-xs group-hover:translate-x-1 transition-transform" />
                  Premium Fencing Services
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-brand-orange transition-colors flex items-center gap-2.5 group">
                  <i className="fas fa-angle-right text-brand-orange text-xs group-hover:translate-x-1 transition-transform" />
                  Fencing FAQs & Pricing Guide
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-brand-orange transition-colors flex items-center gap-2.5 group">
                  <i className="fas fa-angle-right text-brand-orange text-xs group-hover:translate-x-1 transition-transform" />
                  Project Gallery & Portfolio
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-brand-orange transition-colors flex items-center gap-2.5 group">
                  <i className="fas fa-angle-right text-brand-orange text-xs group-hover:translate-x-1 transition-transform" />
                  Fencing Guides & Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-orange transition-colors flex items-center gap-2.5 group">
                  <i className="fas fa-angle-right text-brand-orange text-xs group-hover:translate-x-1 transition-transform" />
                  Request Free Estimate
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Hours & Depots */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-extrabold mb-5 uppercase tracking-wider text-xs flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-orange" />
              Working Hours & Depots
            </h4>

            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                <span className="text-white font-bold block text-xs uppercase tracking-wider">
                  Installation Hours
                </span>
                <div className="flex justify-between text-gray-400">
                  <span>Mon – Fri:</span>
                  <span className="text-white font-semibold">07:00 AM – 18:30 PM</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Saturday:</span>
                  <span className="text-white font-semibold">08:00 AM – 16:00 PM</span>
                </div>
                <div className="flex justify-between text-brand-orange font-semibold pt-1 border-t border-white/5">
                  <span>Sunday:</span>
                  <span>Emergency Call-Out</span>
                </div>
              </div>

              <div className="text-xs text-gray-400 leading-relaxed">
                <span className="text-white font-bold block mb-1">Service Coverage Area:</span>
                Chennai, Madurai, Namakkal, Erode & Surrounding Regions across South India.
              </div>
            </div>
          </div>

          {/* Col 4: Quick Estimate CTA */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <h4 className="text-white font-extrabold mb-5 uppercase tracking-wider text-xs flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-orange" />
                Instant Quote
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">
                Send us your perimeter dimensions on WhatsApp for an immediate estimate within 30 minutes.
              </p>
            </div>

            <a
              href={siteConfig.socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-orange w-full text-center flex items-center justify-between shadow-xl shadow-brand-orange/20 text-xs py-3 px-4"
            >
              <span>Chat On WhatsApp</span>
              <span className="btn-icon-wrapper w-7 h-7 bg-white/20">
                <i className="fab fa-whatsapp text-white text-xs" />
              </span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p className="text-center sm:text-left">
            &copy; 2026 <span className="text-white font-bold">Jfencing Ltd</span>. All Rights Reserved. Engineered for Lifetime Security.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <Link href="/about" className="hover:text-brand-orange transition-colors">About Us</Link>
            <span className="text-gray-700">•</span>
            <Link href="/services" className="hover:text-brand-orange transition-colors">Services</Link>
            <span className="text-gray-700">•</span>
            <Link href="/faq" className="hover:text-brand-orange transition-colors">FAQ</Link>
            <span className="text-gray-700">•</span>
            <Link href="/gallery" className="hover:text-brand-orange transition-colors">Projects</Link>
            <span className="text-gray-700">•</span>
            <Link href="/contact" className="hover:text-brand-orange transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
