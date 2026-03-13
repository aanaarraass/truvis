import ScrollReveal from "@/components/ui/ScrollReveal";

interface CtaBandData {
  headline: string;
  subheadline: string;
  primaryCta: { text: string; href: string };
  secondaryCta: { text: string; href: string };
}

export default function CtaBand({ data }: { data: CtaBandData }) {
  return (
    <section id="cta-band" className="bg-azure py-[5.5rem]">
      <div className="max-w-wrap mx-auto px-12 max-lg:px-6">
        <ScrollReveal>
          <div className="flex items-center justify-between gap-12 flex-wrap max-lg:flex-col max-lg:text-center">
            <h2 className="font-head text-[clamp(1.7rem,3vw,2.6rem)] font-extrabold tracking-[-0.04em] text-white max-w-[580px] leading-[1.13]">
              {data.headline.split("\n").map((line, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
              <span className="block opacity-65 font-semibold text-[0.75em]">
                {data.subheadline}
              </span>
            </h2>

            <div className="flex gap-4 flex-shrink-0 flex-wrap max-lg:justify-center">
              <a
                href={data.primaryCta.href}
                className="font-head font-bold text-[0.82rem] tracking-[0.02em] text-azure bg-white px-8 py-[0.9rem] rounded-sm border-none cursor-pointer transition-all duration-300 hover:bg-ivory hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
              >
                {data.primaryCta.text}
              </a>
              <a
                href={data.secondaryCta.href}
                className="font-head font-bold text-[0.82rem] tracking-[0.02em] text-white bg-white/15 px-8 py-[0.9rem] rounded-sm border-[1.5px] border-white/30 cursor-pointer transition-all duration-300 hover:bg-white/25 hover:-translate-y-0.5"
              >
                {data.secondaryCta.text}
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
