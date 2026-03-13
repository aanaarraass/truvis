"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import MobileMenu from "./MobileMenu";

interface NavLink {
  icon: string;
  label: string;
  desc?: string;
  href: string;
}

interface NavigationData {
  services: NavLink[];
  industries: NavLink[];
  company: NavLink[];
  profileHref: string;
  consultationHref: string;
}

interface Props {
  navigation: NavigationData;
  locale: string;
}

const LogoIcon = () => (
  <div className="w-[38px] h-[38px] bg-navy rounded-[10px] grid place-items-center flex-shrink-0 transition-colors duration-300 group-hover:bg-azure">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
      <path d="M2 17l10 5 10-5"/>
      <path d="M2 12l10 5 10-5"/>
    </svg>
  </div>
);

const ChevronDown = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="2,4 6,8 10,4"/>
  </svg>
);

function DropdownMenu({
  items,
  narrow = false,
}: {
  items: NavLink[];
  narrow?: boolean;
}) {
  return (
    <div
      className={cn(
        "nav-drop",
        narrow && "narrow"
      )}
    >
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className="flex items-start gap-[0.9rem] p-[0.85rem_1rem] rounded-[12px] cursor-pointer transition-colors duration-200 hover:bg-ivory group/dd"
        >
          <div className="w-[38px] h-[38px] rounded-[9px] bg-ivory-2 grid place-items-center text-[1rem] flex-shrink-0 transition-colors duration-200 group-hover/dd:bg-[rgba(0,115,230,0.18)]">
            {item.icon}
          </div>
          <div>
            <div className="font-head text-[0.84rem] font-bold text-ink mb-[0.15rem] leading-[1.2]">
              {item.label}
            </div>
            {item.desc && (
              <div className="text-[0.73rem] text-slate-lt leading-[1.45]">
                {item.desc}
              </div>
            )}
          </div>
        </a>
      ))}
    </div>
  );
}

export default function Header({ navigation, locale }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const toggleMenu = (name: string) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  return (
    <>
      <nav
        ref={navRef}
        className={cn(
          "fixed top-0 left-0 right-0 z-[999] transition-all duration-300",
          scrolled
            ? "bg-ivory/97 backdrop-blur-[22px] shadow-nav"
            : "bg-transparent"
        )}
        style={{ top: 0 }}
      >
        <div className="max-w-wrap mx-auto px-12 h-[72px] flex items-center gap-8">
          {/* Logo */}
          <Link href={`/${locale === "en" ? "" : locale}`} className="flex items-center gap-[0.8rem] flex-shrink-0 group">
            <LogoIcon />
            <div>
              <div className="font-head text-[1.1rem] font-extrabold text-ink tracking-[-0.03em] leading-[1]">
                TruVis Tech
              </div>
              <div className="text-[0.58rem] tracking-[0.18em] uppercase text-slate-lt mt-[2px]">
                Technology Division · TruVis International
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-[0.1rem] list-none ml-4 flex-1">
            {/* Services */}
            <li
              className={cn("relative", openMenu === "svc" && "nav-item-open")}
            >
              <button
                className="flex items-center gap-[0.35rem] px-[0.95rem] py-2 text-[0.8rem] font-medium text-slate rounded-sm cursor-pointer transition-all duration-200 bg-none border-none hover:text-ink hover:bg-black/5"
                onClick={() => toggleMenu("svc")}
              >
                Services{" "}
                <span className="nav-chevron transition-transform duration-300">
                  <ChevronDown />
                </span>
              </button>
              <DropdownMenu items={navigation.services} />
            </li>

            {/* Industries */}
            <li
              className={cn("relative", openMenu === "ind" && "nav-item-open")}
            >
              <button
                className="flex items-center gap-[0.35rem] px-[0.95rem] py-2 text-[0.8rem] font-medium text-slate rounded-sm cursor-pointer transition-all duration-200 bg-none border-none hover:text-ink hover:bg-black/5"
                onClick={() => toggleMenu("ind")}
              >
                Industries{" "}
                <span className="nav-chevron transition-transform duration-300">
                  <ChevronDown />
                </span>
              </button>
              <DropdownMenu items={navigation.industries} narrow />
            </li>

            {/* Company */}
            <li
              className={cn("relative", openMenu === "co" && "nav-item-open")}
            >
              <button
                className="flex items-center gap-[0.35rem] px-[0.95rem] py-2 text-[0.8rem] font-medium text-slate rounded-sm cursor-pointer transition-all duration-200 bg-none border-none hover:text-ink hover:bg-black/5"
                onClick={() => toggleMenu("co")}
              >
                Company{" "}
                <span className="nav-chevron transition-transform duration-300">
                  <ChevronDown />
                </span>
              </button>
              <DropdownMenu items={navigation.company} narrow />
            </li>

            <li>
              <a
                href="#process"
                className="flex items-center px-[0.95rem] py-2 text-[0.8rem] font-medium text-slate rounded-sm transition-all duration-200 hover:text-ink hover:bg-black/5"
              >
                Our Approach
              </a>
            </li>
            <li>
              <a
                href="#presence"
                className="flex items-center px-[0.95rem] py-2 text-[0.8rem] font-medium text-slate rounded-sm transition-all duration-200 hover:text-ink hover:bg-black/5"
              >
                Global Offices
              </a>
            </li>
          </ul>

          {/* Nav Right */}
          <div className="hidden lg:flex items-center gap-3 ml-auto flex-shrink-0">
            <a
              href={navigation.profileHref}
              className="text-[0.79rem] font-medium text-slate px-4 py-2 rounded-sm transition-all duration-200 border border-transparent hover:text-ink hover:border-[rgba(10,15,30,0.09)] hover:bg-ivory-2"
            >
              Company Profile
            </a>
            <a
              href={navigation.consultationHref}
              className="font-head text-[0.79rem] font-bold tracking-[0.01em] text-white bg-azure px-[1.4rem] py-[0.6rem] rounded-sm border-none cursor-pointer transition-all duration-300 hover:bg-azure-lt hover:-translate-y-px hover:shadow-azure"
            >
              Free Consultation
            </a>
          </div>

          {/* Language Toggle */}
          <a
            href={locale === "en" ? "/ar" : "/"}
            className="hidden lg:flex text-[0.75rem] font-medium text-slate-lt hover:text-ink transition-colors duration-200 border border-ivory-3 rounded-sm px-3 py-1.5"
          >
            {locale === "en" ? "عربي" : "EN"}
          </a>

          {/* Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-[5px] p-[0.6rem] cursor-pointer border-none bg-none rounded-sm ml-auto"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span
              className={cn(
                "w-[22px] h-[2px] bg-ink rounded-sm block transition-all duration-300",
                mobileOpen && "rotate-45 translate-x-[5px] translate-y-[7px]"
              )}
            />
            <span
              className={cn(
                "w-[22px] h-[2px] bg-ink rounded-sm block transition-all duration-300",
                mobileOpen && "opacity-0 translate-x-2"
              )}
            />
            <span
              className={cn(
                "w-[22px] h-[2px] bg-ink rounded-sm block transition-all duration-300",
                mobileOpen && "-rotate-45 translate-x-[5px] -translate-y-[7px]"
              )}
            />
          </button>
        </div>
      </nav>

      <MobileMenu
        open={mobileOpen}
        navigation={navigation}
        locale={locale}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}
