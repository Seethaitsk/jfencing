"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/siteConfig";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);

  const serviceSubItems = [
    { name: "Chain Link Fencing", href: "/services/chain-link-fencing", icon: "fa-border-all" },
    { name: "Barbed Wire Fencing", href: "/services/barbed-wire-fencing", icon: "fa-shield-halved" },
    { name: "Concertina Coil Fencing", href: "/services/concertina-coil-fencing", icon: "fa-circle-nodes" },
    { name: "Fencing Contractor", href: "/services/fencing-contractor", icon: "fa-user-gear" },
    { name: "PVC Chain Link Fencing", href: "/services/pvc-chain-link-fencing", icon: "fa-layer-group" },
    { name: "RCC Cement Post", href: "/services/rcc-cement-post", icon: "fa-cubes" },
    { name: "Rock Stone Fencing", href: "/services/rock-stone-fencing", icon: "fa-mountain-city" },
  ];

  const mainNavLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Gallery", href: "/gallery" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <div
      className={`fixed inset-y-0 right-0 z-50 w-84 max-w-[88vw] bg-[#111111] text-white p-6 shadow-2xl transition-transform duration-300 transform lg:hidden border-l border-white/10 flex flex-col justify-between overflow-y-auto ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div>
        <div className="flex justify-between items-center mb-8">
          <Link href="/" onClick={onClose} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-brand-orange flex items-center justify-center text-white">
              <i className="fas fa-shield-alt" />
            </div>
            <span className="text-xl font-bold tracking-tight">Jfencing</span>
          </Link>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="text-white hover:text-brand-orange focus:outline-none transition-colors"
          >
            <i className="fas fa-times text-2xl" />
          </button>
        </div>

        <nav className="flex flex-col gap-4 font-semibold text-base">
          {/* Home */}
          <Link
            href="/"
            onClick={onClose}
            className={`transition-colors py-1 ${
              isActive("/") ? "text-brand-orange font-bold" : "hover:text-brand-orange"
            }`}
          >
            Home
          </Link>

          {/* About Us */}
          <Link
            href="/about"
            onClick={onClose}
            className={`transition-colors py-1 ${
              isActive("/about") ? "text-brand-orange font-bold" : "hover:text-brand-orange"
            }`}
          >
            About Us
          </Link>

          {/* Services Accordion Item */}
          <div className="py-1">
            <div className="flex items-center justify-between">
              <Link
                href="/services"
                onClick={onClose}
                className={`transition-colors ${
                  isActive("/services") ? "text-brand-orange font-bold" : "hover:text-brand-orange"
                }`}
              >
                Services
              </Link>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className="w-8 h-8 rounded-lg bg-brand-orange/20 text-brand-orange hover:bg-brand-orange hover:text-white flex items-center justify-center transition-colors"
                aria-label="Toggle services menu"
              >
                <i className={`fas fa-chevron-down text-xs transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>
            </div>

            {/* Expandable Crisp White Container for Mobile Sub-items */}
            {servicesOpen && (
              <div className="mt-3 bg-white text-brand-dark p-3 rounded-2xl border border-gray-200 space-y-1.5 shadow-lg">
                <div className="text-[10px] font-black uppercase tracking-wider text-brand-orange px-2 pb-1 border-b border-gray-100">
                  Fencing Solutions
                </div>
                {serviceSubItems.map((sub) => {
                  const isSubActive = pathname === sub.href;
                  return (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={onClose}
                      className={`flex items-center gap-2.5 text-xs px-2 py-2 rounded-xl transition-all ${
                        isSubActive
                          ? "bg-brand-orange text-white font-black"
                          : "text-gray-900 font-bold hover:bg-[#fde8e8] hover:text-brand-orange"
                      }`}
                    >
                      <span className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs shrink-0 ${
                        isSubActive ? "bg-white/20 text-white" : "bg-[#fde8e8] text-brand-orange"
                      }`}>
                        <i className={`fas ${sub.icon}`} />
                      </span>
                      <span>{sub.name}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Other Links */}
          {mainNavLinks.slice(2).map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`transition-colors py-1 ${
                  active ? "text-brand-orange font-bold" : "hover:text-brand-orange"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-white/10 pt-6 mt-6">
        <Link
          href="/contact"
          onClick={onClose}
          className="btn-pill btn-pill-orange w-full text-center flex items-center justify-between mb-4 text-sm"
        >
          Get Free Quote
          <span className="btn-icon-wrapper">
            <i className="fas fa-arrow-up-right-from-square text-xs text-white" />
          </span>
        </Link>
        <div className="text-gray-400 text-xs space-y-2">
          <p>
            <i className="fas fa-phone text-brand-orange mr-2" /> {siteConfig.phone}
          </p>
          <p>
            <i className="fas fa-envelope text-brand-orange mr-2" /> {siteConfig.email}
          </p>
        </div>
      </div>
    </div>
  );
}
