"use client";

interface AnnouncementBarData {
  text: string;
  highlight: string;
  ctaText: string;
  ctaHref: string;
}

interface Props {
  data: AnnouncementBarData;
}

export default function AnnouncementBar({ data }: Props) {
  if (!data) return null;
  return (
    <div className="bg-navy text-white/70 font-body text-[0.74rem] text-center px-4 py-[0.55rem] tracking-[0.02em]">
      {data.text}{" "}
      <strong className="text-white font-semibold">{data.highlight}</strong>
      <a
        href={data.ctaHref}
        className="text-azure-lt underline ml-[0.4rem] transition-opacity duration-200 hover:opacity-80"
      >
        {data.ctaText}
      </a>
    </div>
  );
}
