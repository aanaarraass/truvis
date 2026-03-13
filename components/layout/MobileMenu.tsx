"use client";

import { cn } from "@/lib/utils";

interface NavLink {
  icon: string;
  label: string;
  href: string;
}

interface NavigationData {
  services: NavLink[];
  industries: NavLink[];
  company: NavLink[];
  consultationHref: string;
}

interface Props {
  open: boolean;
  navigation: NavigationData;
  locale: string;
  onClose: () => void;
}

export default function MobileMenu({ open, navigation, locale, onClose }: Props) {
  return (
    <div
      className={cn(
        "fixed top-[72px] left-0 right-0 bottom-0 bg-white z-[998] overflow-y-auto px-8 pt-6 pb-12 border-t border-[rgba(10,15,30,0.09)] transition-opacity duration-250",
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}
    >
      <div className="text-[0.65rem] tracking-[0.2em] uppercase text-slate-lt pt-[0.8rem] pb-[0.5rem]">
        Services
      </div>
      {navigation.services.map((item) => (
        <a
          key={item.label}
          href={item.href}
          onClick={onClose}
          className="flex items-center gap-2 py-[0.6rem] text-[0.92rem] font-medium text-ink border-b border-[rgba(10,15,30,0.06)]"
        >
          {item.icon} {item.label}
        </a>
      ))}

      <div className="text-[0.65rem] tracking-[0.2em] uppercase text-slate-lt pt-[0.8rem] pb-[0.5rem] border-t border-[rgba(10,15,30,0.09)] mt-[0.8rem]">
        Company
      </div>
      {navigation.company.map((item) => (
        <a
          key={item.label}
          href={item.href}
          onClick={onClose}
          className="flex items-center gap-2 py-[0.6rem] text-[0.92rem] font-medium text-ink border-b border-[rgba(10,15,30,0.06)]"
        >
          {item.icon} {item.label}
        </a>
      ))}

      <a
        href="#process"
        onClick={onClose}
        className="flex items-center gap-2 py-[0.6rem] text-[0.92rem] font-medium text-ink border-b border-[rgba(10,15,30,0.06)]"
      >
        Our Approach
      </a>
      <a
        href="#presence"
        onClick={onClose}
        className="flex items-center gap-2 py-[0.6rem] text-[0.92rem] font-medium text-ink border-b border-[rgba(10,15,30,0.06)]"
      >
        Global Offices
      </a>
      <a
        href="#testimonials"
        onClick={onClose}
        className="flex items-center gap-2 py-[0.6rem] text-[0.92rem] font-medium text-ink border-b border-[rgba(10,15,30,0.06)]"
      >
        Client Stories
      </a>
      <a
        href="#contact"
        onClick={onClose}
        className="flex items-center gap-2 py-[0.6rem] text-[0.92rem] font-medium text-ink border-b border-[rgba(10,15,30,0.06)]"
      >
        Contact
      </a>

      <div className="flex gap-2 mt-4">
        <a
          href={navigation.consultationHref}
          onClick={onClose}
          className="block flex-1 text-center bg-azure text-white font-head font-bold text-[0.9rem] py-4 rounded-[12px] mt-4"
        >
          Get a Free Consultation →
        </a>
        <a
          href={locale === "en" ? "/ar" : "/"}
          onClick={onClose}
          className="flex items-center justify-center mt-4 border border-ivory-3 rounded-[12px] px-4 text-sm text-slate font-medium"
        >
          {locale === "en" ? "عربي" : "EN"}
        </a>
      </div>
    </div>
  );
}
