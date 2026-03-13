interface FooterLink {
  label: string;
  href: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface FooterSocial {
  label: string;
  icon: string;
  href: string;
}

interface FooterData {
  description: string;
  tagline: string;
  socials: FooterSocial[];
  columns: FooterColumn[];
  legal: FooterLink[];
  copyright: string;
}

const LogoIcon = () => (
  <div className="w-[42px] h-[42px] rounded-[10px] bg-white/[0.06] grid place-items-center mb-[1.2rem]">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
      <path d="M2 17l10 5 10-5"/>
      <path d="M2 12l10 5 10-5"/>
    </svg>
  </div>
);

export default function Footer({ data }: { data: FooterData }) {
  return (
    <footer className="bg-ink pt-[5.5rem] pb-[2.5rem]">
      <div className="max-w-wrap mx-auto px-12">
        {/* Main grid */}
        <div
          className="grid gap-12 pb-[3.5rem] border-b border-white/[0.07] mb-[2.5rem]"
          style={{ gridTemplateColumns: "2.2fr 1fr 1fr 1fr" }}
        >
          {/* Brand */}
          <div>
            <LogoIcon />
            <div className="font-head text-[1.1rem] font-extrabold text-white mb-[0.2rem] tracking-[-0.02em]">
              TruVis Tech
            </div>
            <div className="text-[0.6rem] tracking-[0.16em] uppercase text-white/[0.22] mb-4">
              A Division of TruVis International Services
            </div>
            <div className="text-[0.78rem] text-white/[0.32] leading-[1.8] max-w-[290px]">
              {data.description}
            </div>
            <div className="font-head text-[0.85rem] font-bold text-white/[0.18] mt-[1.2rem] tracking-[-0.01em] italic">
              {data.tagline}
            </div>
            {/* Socials */}
            <div className="flex gap-[0.6rem] mt-[1.6rem]">
              {data.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  title={soc.label}
                  className="w-[34px] h-[34px] rounded-[8px] border border-white/10 grid place-items-center text-[0.78rem] text-white/30 transition-all duration-300 cursor-pointer hover:border-azure hover:text-azure-lt hover:bg-[rgba(0,115,230,0.1)]"
                >
                  {soc.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {data.columns.map((col) => (
            <div key={col.title}>
              <div className="text-[0.64rem] font-bold tracking-[0.2em] uppercase text-white/25 mb-[1.3rem]">
                {col.title}
              </div>
              <ul className="flex flex-col gap-[0.55rem]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[0.8rem] text-white/40 transition-colors duration-300 hover:text-white/85"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex justify-between items-center flex-wrap gap-4">
          <span className="text-[0.72rem] text-white/[0.18]">{data.copyright}</span>
          <div className="flex gap-6">
            {data.legal.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[0.72rem] text-white/[0.18] transition-colors duration-300 hover:text-white/50"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
