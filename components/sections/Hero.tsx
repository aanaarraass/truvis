"use client";

interface HeroStat {
  number: string;
  suffix: string;
  label: string;
}

interface HeroData {
  badge: string;
  headline: string[];
  subheadline: string;
  primaryCta: { text: string; href: string };
  secondaryCta: { text: string; href: string };
  proofLabel: string;
  proofLogos: string[];
  stats: HeroStat[];
  services: string[];
}

const ArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M2 7h10M8 3l4 4-4 4"/>
  </svg>
);

export default function Hero({ data }: { data: HeroData }) {
  return (
    <section
      id="hero"
      className="pt-[72px] bg-navy min-h-screen flex flex-col relative overflow-hidden"
    >
      {/* Background elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,115,230,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(0,115,230,.055) 1px,transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="absolute w-[700px] h-[700px] rounded-full pointer-events-none top-[-200px] right-[-150px] bg-[radial-gradient(circle,rgba(0,115,230,.2)_0%,transparent_68%)]" />
      <div className="absolute w-[380px] h-[380px] rounded-full pointer-events-none bottom-[60px] left-[-80px] bg-[radial-gradient(circle,rgba(0,115,230,.1)_0%,transparent_70%)]" />
      <div className="absolute top-0 left-1/2 w-px h-full pointer-events-none bg-[linear-gradient(to_bottom,transparent,rgba(0,115,230,.15),transparent)]" />

      <div className="flex-1 grid grid-cols-[1.15fr_1fr] gap-16 items-center px-12 py-20 max-w-wrap mx-auto w-full max-lg:grid-cols-1 max-lg:gap-12 max-sm:px-6 max-sm:py-16">
        {/* Left Column */}
        <div>
          {/* Badge */}
          <div className="hero-anim-1 inline-flex items-center gap-[0.6rem] text-[0.72rem] font-semibold tracking-[0.12em] uppercase text-white/60 border border-white/[0.12] px-4 py-[0.38rem] rounded-full mb-8">
            <span className="w-[7px] h-[7px] rounded-full bg-azure-lt animate-blink" />
            {data.badge}
          </div>

          {/* Headline */}
          <h1 className="hero-anim-2 font-head text-[clamp(2.8rem,4.8vw,5.6rem)] font-extrabold leading-[0.98] tracking-[-0.05em] text-white mb-8">
            {data.headline[0]}
            <br />
            <em className="not-italic block azure-gradient-text">{data.headline[1]}</em>
            <span className="text-white/[0.28]">{data.headline[2]}</span>
          </h1>

          {/* Sub */}
          <p className="hero-anim-3 text-[1.05rem] text-white/[0.52] leading-[1.82] max-w-[500px] mb-[2.8rem] font-light">
            {data.subheadline}
          </p>

          {/* CTAs */}
          <div className="hero-anim-4 flex items-center gap-5 flex-wrap">
            <a
              href={data.primaryCta.href}
              className="inline-flex items-center gap-[0.6rem] font-head font-bold text-[0.82rem] tracking-[0.02em] text-white bg-azure px-[1.9rem] py-[0.85rem] rounded-sm border-none cursor-pointer transition-all duration-300 hover:bg-azure-lt hover:-translate-y-0.5 hover:shadow-azure"
            >
              {data.primaryCta.text} <ArrowIcon />
            </a>
            <a
              href={data.secondaryCta.href}
              className="inline-flex items-center gap-2 text-[0.84rem] font-medium text-white/45 transition-colors duration-300 hover:text-white group"
            >
              {data.secondaryCta.text}{" "}
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Trust proof */}
          <div className="hero-anim-5 mt-14 pt-10 border-t border-white/[0.07]">
            <div className="text-[0.67rem] tracking-[0.18em] uppercase text-white/[0.22] mb-4">
              {data.proofLabel}
            </div>
            <div className="flex items-center gap-10 flex-wrap">
              {data.proofLogos.map((logo) => (
                <span
                  key={logo}
                  className="font-head text-[0.8rem] font-bold text-white/[0.18] tracking-[0.04em] transition-colors duration-300 cursor-default hover:text-white/[0.42]"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Stats Card */}
        <div className="hero-card-anim max-lg:hidden bg-white/[0.04] border border-white/10 rounded-[20px] p-10 backdrop-blur-[12px]">
          <div className="grid grid-cols-2 gap-4 mb-8">
            {data.stats.map((stat) => (
              <div
                key={stat.label}
                className="p-[1.4rem] bg-white/[0.04] border border-white/[0.07] rounded-[12px] transition-colors duration-300 hover:bg-[rgba(0,115,230,0.12)] cursor-default"
              >
                <div className="font-head text-[2.4rem] font-extrabold text-white tracking-[-0.05em] leading-[1]">
                  {stat.number}
                  <span className="text-azure-lt">{stat.suffix}</span>
                </div>
                <div className="text-[0.68rem] text-white/35 mt-[0.3rem] tracking-[0.05em]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-[0.45rem]">
            {data.services.map((svc) => (
              <div
                key={svc}
                className="flex items-center justify-between px-4 py-3 bg-white/[0.04] border border-white/[0.06] rounded-[9px] cursor-default transition-all duration-300 hover:bg-[rgba(0,115,230,0.1)] hover:border-[rgba(0,115,230,0.25)] group"
              >
                <span className="text-[0.8rem] font-medium text-white/65">{svc}</span>
                <span className="text-[0.72rem] text-azure-lt opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">→</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
