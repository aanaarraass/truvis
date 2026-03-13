import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

interface WhyItem {
  icon: string;
  title: string;
  desc: string;
}

interface WhyPanel {
  metric: string;
  metricSuffix: string;
  title: string;
  body: string;
  checks: string[];
  certs: string[];
}

interface WhyData {
  eyebrow: string;
  headline: string;
  headlineMuted: string;
  description: string;
  items: WhyItem[];
  panel: WhyPanel;
}

export default function WhyTruVis({ data }: { data: WhyData }) {
  return (
    <section id="why" className="bg-ivory py-[7.5rem] max-lg:py-20">
      <div className="max-w-wrap mx-auto px-12 max-lg:px-6">
        <div className="grid grid-cols-2 gap-24 items-center max-lg:grid-cols-1 max-lg:gap-12">
          {/* Left */}
          <div>
            <ScrollReveal>
              <SectionEyebrow>{data.eyebrow}</SectionEyebrow>
              <h2 className="font-head text-[clamp(2rem,3.2vw,3.2rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-ink">
                {data.headline}
                <br />
                <span className="text-slate-lt">{data.headlineMuted}</span>
              </h2>
              <p className="text-[0.97rem] text-slate leading-[1.88] max-w-[540px] mt-[0.9rem]">
                {data.description}
              </p>
            </ScrollReveal>

            <div className="flex flex-col mt-6">
              {data.items.map((item, i) => {
                const delay = (i % 3 === 0 ? 1 : i % 3 === 1 ? 1 : 2) as 1 | 2;
                return (
                  <ScrollReveal key={item.title} delay={delay}>
                    <div className="flex items-start gap-5 py-6 border-b border-[rgba(10,15,30,0.09)] first:border-t transition-all duration-300 hover:pl-[0.6rem] group">
                      <div className="w-[42px] h-[42px] rounded-[10px] bg-white border border-[rgba(10,15,30,0.09)] grid place-items-center text-[1.1rem] flex-shrink-0 transition-all duration-300 group-hover:bg-[rgba(0,115,230,0.18)] group-hover:border-[rgba(0,115,230,0.2)]">
                        {item.icon}
                      </div>
                      <div>
                        <div className="font-head text-[0.9rem] font-extrabold text-ink mb-1">
                          {item.title}
                        </div>
                        <div className="text-[0.8rem] text-slate leading-[1.65]">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* Right panel */}
          <ScrollReveal delay={2}>
            <div className="why-panel bg-navy rounded-[20px] p-12 relative overflow-hidden">
              <div className="font-head text-[clamp(3rem,5.5vw,5.5rem)] font-extrabold tracking-[-0.06em] text-white leading-[1] mb-[0.4rem]">
                {data.panel.metric}
                <span className="azure-gradient-text">{data.panel.metricSuffix}</span>
              </div>
              <div className="font-head text-[1.08rem] font-bold text-white/90 mb-[0.6rem]">
                {data.panel.title}
              </div>
              <div className="text-[0.82rem] text-white/42 leading-[1.82] mb-8">
                {data.panel.body}
              </div>
              <div className="flex flex-col gap-[0.65rem] mb-8 relative z-10">
                {data.panel.checks.map((check) => (
                  <div
                    key={check}
                    className="flex items-center gap-[0.8rem] text-[0.8rem] text-white/60"
                  >
                    <span className="min-w-[20px] h-[20px] rounded-full bg-[rgba(0,115,230,0.25)] flex items-center justify-center text-azure-lt text-[0.7rem] font-bold">✓</span>
                    {check}
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2 pt-6 border-t border-white/[0.08] relative z-10">
                {data.panel.certs.map((cert) => (
                  <span
                    key={cert}
                    className="text-[0.68rem] font-semibold tracking-[0.06em] text-white/50 border border-white/[0.14] px-[0.85rem] py-[0.3rem] rounded-sm"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
