import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

interface Industry {
  icon: string;
  title: string;
  desc: string;
  list: string[];
}

interface IndustriesData {
  eyebrow: string;
  headline: string;
  headlineMuted: string;
  description: string;
  items: Industry[];
}

export default function Industries({ data }: { data: IndustriesData }) {
  return (
    <section id="industries" className="bg-navy relative overflow-hidden py-[7.5rem] max-lg:py-20">
      {/* BG gradient */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,115,230,.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-wrap mx-auto px-12 relative max-lg:px-6">
        <ScrollReveal>
          <div className="flex justify-between items-end flex-wrap gap-8 mb-1">
            <div>
              <SectionEyebrow light>
                {data.eyebrow}
              </SectionEyebrow>
              <h2 className="font-head text-[clamp(2rem,3.2vw,3.2rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-white">
                {data.headline}
                <br />
                <span className="text-white/[0.28]">{data.headlineMuted}</span>
              </h2>
            </div>
            <p className="text-[0.97rem] text-white/45 leading-[1.88] max-w-[540px] mt-0">
              {data.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-3 gap-6 mt-14 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {data.items.map((ind, i) => {
            const delay = ([0, 1, 2, 1, 2, 3] as const)[i] || 0;
            return (
              <ScrollReveal key={ind.title} delay={delay}>
                <div className="border border-white/[0.07] rounded-[20px] p-8 transition-all duration-300 cursor-default relative overflow-hidden bg-white/[0.02] hover:border-[rgba(0,115,230,0.4)] hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)] group h-full">
                  {/* Glow overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(0,115,230,.1),transparent)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none" />

                  <span className="text-[2rem] mb-[1.3rem] block relative z-10">{ind.icon}</span>
                  <h3 className="font-head text-[1.05rem] font-extrabold text-white mb-2 tracking-[-0.02em] relative z-10">
                    {ind.title}
                  </h3>
                  <p className="text-[0.8rem] text-white/40 leading-[1.7] mb-[1.4rem] relative z-10">
                    {ind.desc}
                  </p>
                  <ul className="flex flex-col gap-[0.4rem] relative z-10">
                    {ind.list.map((item) => (
                      <li
                        key={item}
                        className="text-[0.76rem] text-white/50 flex gap-[0.7rem] items-start leading-[1.5]"
                      >
                        <span className="text-azure-lt flex-shrink-0 text-[0.7rem] mt-[0.12rem]">→</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
