interface TrustStripData {
  label: string;
  logos: string[];
}

export default function TrustStrip({ data }: { data: TrustStripData }) {
  return (
    <section
      id="trust"
      className="bg-white border-b border-[rgba(10,15,30,0.09)] py-12"
    >
      <div className="max-w-wrap mx-auto px-12">
        <div className="flex items-center justify-center gap-14 flex-wrap">
          <span className="text-[0.68rem] tracking-[0.18em] uppercase text-slate-lt whitespace-nowrap">
            {data.label}
          </span>
          <div className="flex items-center gap-12 flex-wrap justify-center">
            {data.logos.map((logo) => (
              <span
                key={logo}
                className="font-head text-[0.82rem] font-bold text-ivory-3 tracking-[0.04em] transition-colors duration-300 cursor-default hover:text-slate-lt"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
