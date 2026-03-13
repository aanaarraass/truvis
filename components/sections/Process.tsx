import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

interface ProcessStep {
  number: string;
  title: string;
  desc: string;
  outcome: string;
}

interface ProcessData {
  eyebrow: string;
  headline: string;
  headlineMuted: string;
  description: string;
  steps: ProcessStep[];
  cta: { text: string; href: string };
}

export default function Process({ data }: { data: ProcessData }) {
  return (
    <section id="process" className="bg-ivory py-[7.5rem] max-lg:py-20">
      <div className="max-w-wrap mx-auto px-12 max-lg:px-6">
        <ScrollReveal>
          <div className="text-center max-w-[620px] mx-auto">
            <SectionEyebrow centered>{data.eyebrow}</SectionEyebrow>
            <h2 className="font-head text-[clamp(2rem,3.2vw,3.2rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-ink text-center">
              {data.headline}
              <br />
              <span className="text-slate-lt">{data.headlineMuted}</span>
            </h2>
            <p className="text-[0.97rem] text-slate leading-[1.88] max-w-full mt-[0.9rem] text-center mx-auto">
              {data.description}
            </p>
          </div>
        </ScrollReveal>

        {/* Steps */}
        <div className="grid grid-cols-4 mt-[4.5rem] relative max-lg:grid-cols-2 max-lg:gap-10 max-sm:grid-cols-1">
          {/* Connector line */}
          <div className="absolute top-[27px] left-[12.5%] right-[12.5%] h-px bg-[linear-gradient(90deg,var(--azure),rgba(0,115,230,.1))] z-0 max-lg:hidden" />

          {data.steps.map((step, i) => {
            const delay = ([0, 1, 2, 3] as const)[i] || 0;
            return (
              <ScrollReveal key={step.title} delay={delay}>
                <div
                  className="relative z-10 group"
                  style={{ padding: "0 1.8rem" }}
                >
                  {/* Circle */}
                  <div className="w-[54px] h-[54px] rounded-full bg-white border-[1.5px] border-[rgba(10,15,30,0.09)] flex items-center justify-center mb-[1.6rem] transition-all duration-300 group-hover:bg-azure group-hover:border-azure group-hover:shadow-[0_0_0_5px_rgba(0,115,230,0.18)]">
                    <span className="font-head text-[0.78rem] font-extrabold text-slate transition-colors duration-300 group-hover:text-white">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="font-head text-[0.95rem] font-extrabold text-ink mb-[0.6rem] tracking-[-0.02em]">
                    {step.title}
                  </h3>
                  <p className="text-[0.78rem] text-slate leading-[1.75]">
                    {step.desc}
                  </p>
                  <div className="inline-flex items-center gap-[0.4rem] mt-[0.8rem] text-[0.7rem] font-semibold text-azure tracking-[0.04em]">
                    <span className="bg-[rgba(0,115,230,0.18)] px-[0.3rem] py-[0.1rem] rounded-[4px]">✓</span>
                    {step.outcome}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal>
          <div className="text-center mt-14">
            <a
              href={data.cta.href}
              className="inline-flex items-center gap-[0.6rem] font-head font-bold text-[0.82rem] tracking-[0.02em] text-white bg-azure px-[1.9rem] py-[0.85rem] rounded-sm border-none cursor-pointer transition-all duration-300 hover:bg-azure-lt hover:-translate-y-0.5 hover:shadow-azure"
            >
              {data.cta.text}
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
