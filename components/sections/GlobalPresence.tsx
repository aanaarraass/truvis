import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

interface Office {
  flag: string;
  region: string;
  city: string;
  isHQ: boolean;
  address: string;
  coverage: string;
  services: string[];
}

interface OfficesData {
  eyebrow: string;
  headline: string;
  headlineMuted: string;
  description: string;
  items: Office[];
}

export default function GlobalPresence({ data }: { data: OfficesData }) {
  return (
    <section id="presence" className="bg-white py-[7.5rem] max-lg:py-20">
      <div className="max-w-wrap mx-auto px-12 max-lg:px-6">
        <ScrollReveal>
          <div className="flex justify-between items-end flex-wrap gap-8 mb-4">
            <div>
              <SectionEyebrow>{data.eyebrow}</SectionEyebrow>
              <h2 className="font-head text-[clamp(2rem,3.2vw,3.2rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-ink">
                {data.headline}
                <br />
                <span className="text-slate-lt">{data.headlineMuted}</span>
              </h2>
            </div>
            <p className="text-[0.97rem] text-slate leading-[1.88] max-w-[540px] mt-0">
              {data.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-4 gap-6 mt-14 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {data.items.map((office, i) => {
            const delay = ([0, 1, 2, 3] as const)[i] || 0;
            return (
              <ScrollReveal key={office.city} delay={delay}>
                <div className="border border-[rgba(10,15,30,0.09)] rounded-[20px] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] hover:border-[rgba(0,115,230,0.2)] h-full flex flex-col">
                  {/* Flag header */}
                  <div className="bg-navy px-8 py-[1.8rem] relative overflow-hidden">
                    <div className="absolute right-[-20px] bottom-[-20px] w-[80px] h-[80px] rounded-full border border-white/[0.06]" />
                    <span className="text-[2.2rem] block mb-[0.8rem] relative z-10">
                      {office.flag}
                    </span>
                    <div className="font-head text-[0.62rem] font-bold tracking-[0.2em] uppercase text-azure-lt relative z-10">
                      {office.region}
                    </div>
                    <div className="font-head text-[1.2rem] font-extrabold text-white tracking-[-0.025em] mt-[0.2rem] relative z-10">
                      {office.city}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="px-8 py-[1.6rem] flex flex-col flex-1">
                    {office.isHQ && (
                      <div className="inline-flex items-center gap-[0.35rem] text-[0.65rem] font-bold tracking-[0.08em] uppercase text-azure bg-[rgba(0,115,230,0.08)] border border-[rgba(0,115,230,0.2)] px-[0.7rem] py-[0.2rem] rounded-[4px] mb-[0.8rem] self-start">
                        ⭐ Global HQ
                      </div>
                    )}
                    <div className="text-[0.66rem] tracking-[0.15em] uppercase text-slate-lt mb-[0.4rem]">
                      Address
                    </div>
                    <div className="text-[0.84rem] font-medium text-ink mb-[0.9rem] leading-[1.4] whitespace-pre-line">
                      {office.address}
                    </div>
                    <div className="text-[0.66rem] tracking-[0.15em] uppercase text-slate-lt mb-[0.4rem]">
                      Coverage
                    </div>
                    <div className="text-[0.84rem] font-medium text-ink mb-[0.9rem] leading-[1.4]">
                      {office.coverage}
                    </div>
                    <div className="flex flex-wrap gap-[0.4rem] mt-auto">
                      {office.services.map((svc) => (
                        <span
                          key={svc}
                          className="text-[0.67rem] font-medium text-slate bg-ivory-2 border border-[rgba(10,15,30,0.06)] px-[0.65rem] py-[0.2rem] rounded-[4px]"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
