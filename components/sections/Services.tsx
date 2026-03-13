import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

interface Service {
  number: string;
  icon: string;
  title: string;
  desc: string;
  stack: string[];
}

export default function Services({ data }: { data: Service[] }) {
  return (
    <section id="services" className="bg-white py-[7.5rem] max-lg:py-20">
      <div className="max-w-wrap mx-auto px-12 max-lg:px-6">
        {/* Header */}
        <ScrollReveal>
          <div className="flex justify-between items-end flex-wrap gap-8 mb-14">
            <div>
              <SectionEyebrow>Our Services</SectionEyebrow>
              <h2 className="font-head text-[clamp(2rem,3.2vw,3.2rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-ink">
                Six Capabilities.
                <br />
                <span className="text-slate-lt">One Unified Partner.</span>
              </h2>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-[0.6rem] font-head font-bold text-[0.82rem] tracking-[0.02em] text-white bg-navy px-[1.9rem] py-[0.85rem] rounded-sm border-none cursor-pointer transition-all duration-300 hover:bg-navy-md hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(13,34,64,0.28)]"
            >
              Discuss Your Project →
            </a>
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {data.map((svc, i) => {
            const delay = ([0, 1, 2, 1, 2, 3] as const)[i] || 0;
            return (
              <ScrollReveal key={svc.title} delay={delay}>
                <div className="svc-card-accent bg-ivory border border-[rgba(10,15,30,0.09)] rounded-[20px] p-[2.2rem] flex flex-col transition-all duration-300 relative overflow-hidden cursor-default hover:bg-white hover:border-[rgba(0,115,230,0.2)] hover:-translate-y-1.5 hover:shadow-card h-full">
                  <div className="font-head text-[0.63rem] font-bold tracking-[0.2em] text-azure mb-[1.3rem]">
                    {svc.number}
                  </div>
                  <span className="text-[1.8rem] mb-4 block">{svc.icon}</span>
                  <h3 className="font-head text-[1.05rem] font-extrabold text-ink tracking-[-0.025em] mb-[0.65rem]">
                    {svc.title}
                  </h3>
                  <p className="text-[0.8rem] text-slate leading-[1.72] flex-1 mb-6">
                    {svc.desc}
                  </p>
                  <div className="flex flex-wrap gap-[0.4rem]">
                    {svc.stack.map((tag) => (
                      <span
                        key={tag}
                        className="text-[0.67rem] font-medium text-slate border border-[rgba(10,15,30,0.09)] px-[0.65rem] py-[0.22rem] rounded-[4px] bg-ivory-2"
                      >
                        {tag}
                      </span>
                    ))}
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
