import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

interface Pillar {
  icon: string;
  title: string;
  desc: string;
}

interface AboutData {
  eyebrow: string;
  headline: string;
  headlineMuted: string;
  quote: string;
  quoteAttr: string;
  paragraphs: string[];
  chips: string[];
  pillars: Pillar[];
}

export default function About({ data }: { data: AboutData }) {
  return (
    <section id="about" className="bg-ivory py-[7.5rem] max-lg:py-20">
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
            </ScrollReveal>

            <ScrollReveal delay={1}>
              <blockquote className="border-l-[3px] border-azure pl-[1.8rem] my-10">
                <p className="font-head text-[clamp(1.2rem,1.9vw,1.65rem)] font-bold leading-[1.35] tracking-[-0.025em] text-ink mb-2">
                  {data.quote}
                </p>
                <cite className="text-[0.73rem] text-slate-lt tracking-[0.06em] uppercase not-italic">
                  {data.quoteAttr}
                </cite>
              </blockquote>
            </ScrollReveal>

            <ScrollReveal delay={2}>
              <div className="flex flex-col gap-4">
                {data.paragraphs.map((para, i) => (
                  <p
                    key={i}
                    className="text-[0.93rem] text-slate leading-[1.9]"
                    dangerouslySetInnerHTML={{ __html: para }}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-2 mt-[1.8rem]">
                {data.chips.map((chip) => (
                  <span
                    key={chip}
                    className="text-[0.72rem] font-medium text-ink bg-ivory-2 border border-[rgba(10,15,30,0.09)] px-[0.9rem] py-[0.3rem] rounded-full tracking-[0.01em]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right — Pillars */}
          <ScrollReveal delay={2}>
            <div
              className="flex flex-col gap-px rounded-[20px] overflow-hidden"
              style={{ background: "rgba(10,15,30,0.09)" }}
            >
              {data.pillars.map((pillar, i) => (
                <div
                  key={pillar.title}
                  className="bg-white px-[1.8rem] py-[1.6rem] flex gap-5 items-start transition-colors duration-300 hover:bg-ivory"
                  style={{
                    borderRadius:
                      i === 0
                        ? "20px 20px 0 0"
                        : i === data.pillars.length - 1
                        ? "0 0 20px 20px"
                        : "0",
                  }}
                >
                  <div className="w-10 h-10 rounded-[10px] bg-[linear-gradient(135deg,#e8f0fe,#dce8ff)] grid place-items-center text-[1.1rem] flex-shrink-0">
                    {pillar.icon}
                  </div>
                  <div>
                    <div className="font-head text-[0.9rem] font-bold text-ink mb-[0.2rem]">
                      {pillar.title}
                    </div>
                    <div className="text-[0.78rem] text-slate leading-[1.6]">
                      {pillar.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
