import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import { cn } from "@/lib/utils";

interface Testimonial {
  featured: boolean;
  quote: string;
  initials: string;
  name: string;
  role: string;
}

interface TestimonialsData {
  eyebrow: string;
  headline: string;
  headlineMuted: string;
  description: string;
  items: Testimonial[];
}

export default function Testimonials({ data }: { data: TestimonialsData }) {
  return (
    <section id="testimonials" className="bg-white py-[7.5rem] max-lg:py-20">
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

        <div className="grid grid-cols-3 gap-6 mt-12 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {data.items.map((testi, i) => {
            const delay = ([0, 1, 2] as const)[i] || 0;
            return (
              <ScrollReveal key={testi.name} delay={delay}>
                <div
                  className={cn(
                    "border rounded-[20px] p-[2.2rem] flex flex-col transition-all duration-300 h-full",
                    "hover:-translate-y-1 hover:shadow-[0_18px_54px_rgba(0,0,0,0.08)]",
                    testi.featured
                      ? "bg-navy border-navy hover:shadow-[0_18px_54px_rgba(0,0,0,0.25)]"
                      : "bg-ivory border-[rgba(10,15,30,0.09)] hover:border-[rgba(0,115,230,0.15)]"
                  )}
                >
                  {/* Stars */}
                  <div
                    className={cn(
                      "tracking-[0.12em] mb-[1.2rem] text-[0.95rem]",
                      testi.featured ? "text-azure-lt" : "text-azure"
                    )}
                  >
                    ★★★★★
                  </div>

                  {/* Quote */}
                  <div className="flex-1 mb-6">
                    <span
                      className={cn(
                        "text-[1.6rem] font-serif leading-[0.5] block mb-2",
                        testi.featured ? "text-azure-lt" : "text-azure"
                      )}
                      style={{ fontFamily: "Georgia, serif" }}
                    >
                      &ldquo;
                    </span>
                    <p
                      className={cn(
                        "text-[0.88rem] leading-[1.78] italic",
                        testi.featured ? "text-white/65" : "text-slate"
                      )}
                    >
                      {testi.quote}
                    </p>
                  </div>

                  {/* Author */}
                  <div
                    className={cn(
                      "flex items-center gap-[0.9rem] pt-[1.2rem] border-t",
                      testi.featured
                        ? "border-white/10"
                        : "border-[rgba(10,15,30,0.09)]"
                    )}
                  >
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full grid place-items-center font-head text-[0.78rem] font-extrabold text-white flex-shrink-0",
                        testi.featured ? "bg-azure" : "bg-navy"
                      )}
                    >
                      {testi.initials}
                    </div>
                    <div>
                      <div
                        className={cn(
                          "font-head text-[0.83rem] font-bold",
                          testi.featured ? "text-white" : "text-ink"
                        )}
                      >
                        {testi.name}
                      </div>
                      <div
                        className={cn(
                          "text-[0.72rem]",
                          testi.featured ? "text-white/38" : "text-slate-lt"
                        )}
                      >
                        {testi.role}
                      </div>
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
