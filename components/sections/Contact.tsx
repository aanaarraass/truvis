"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionEyebrow from "@/components/ui/SectionEyebrow";

const schema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
  organisation: z.string().optional(),
  region: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Please provide more detail"),
});

type FormData = z.infer<typeof schema>;

interface QuickAction {
  icon: string;
  label: string;
  href: string;
}

interface ContactData {
  eyebrow: string;
  headline: string;
  description: string;
  regions: string[];
  services: string[];
  contactDetails: {
    email: string;
    phone: string;
    responseTime: string;
  };
  offices: { flag: string; region: string; detail: string }[];
  quickActions: QuickAction[];
}

export default function Contact({ data }: { data: ContactData }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormData) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("success");
        reset();
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "bg-white border-[1.5px] border-[rgba(10,15,30,0.09)] rounded-[12px] px-[1.1rem] py-[0.82rem] font-body text-[0.87rem] text-ink outline-none transition-all duration-300 w-full focus:border-azure focus:shadow-[0_0_0_4px_rgba(0,115,230,0.1)] placeholder:text-slate-lt";

  return (
    <section id="contact" className="bg-ivory py-[7.5rem] max-lg:py-20">
      <div className="max-w-wrap mx-auto px-12 max-lg:px-6">
        <ScrollReveal>
          <div className="mb-14">
            <SectionEyebrow>{data.eyebrow}</SectionEyebrow>
            <h2 className="font-head text-[clamp(2rem,3.2vw,3.2rem)] font-extrabold tracking-[-0.04em] leading-[1.06] text-ink">
              {data.headline}
            </h2>
            <p className="text-[0.97rem] text-slate leading-[1.88] max-w-[540px] mt-[0.9rem]">
              {data.description}
            </p>
          </div>
        </ScrollReveal>

        <div
          className="grid gap-20 items-start max-lg:grid-cols-1 max-lg:gap-12"
          style={{ gridTemplateColumns: "1.2fr 1fr" }}
        >
          {/* Form */}
          <ScrollReveal>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <div className="flex flex-col gap-[0.42rem]">
                  <label className="font-head text-[0.7rem] font-bold tracking-[0.07em] uppercase text-ink">
                    First Name *
                  </label>
                  <input
                    {...register("firstName")}
                    type="text"
                    placeholder="Ahmed"
                    className={inputClass}
                  />
                  {errors.firstName && (
                    <span className="text-red-500 text-[0.72rem]">{errors.firstName.message}</span>
                  )}
                </div>
                <div className="flex flex-col gap-[0.42rem]">
                  <label className="font-head text-[0.7rem] font-bold tracking-[0.07em] uppercase text-ink">
                    Last Name *
                  </label>
                  <input
                    {...register("lastName")}
                    type="text"
                    placeholder="Al Rashidi"
                    className={inputClass}
                  />
                  {errors.lastName && (
                    <span className="text-red-500 text-[0.72rem]">{errors.lastName.message}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <div className="flex flex-col gap-[0.42rem]">
                  <label className="font-head text-[0.7rem] font-bold tracking-[0.07em] uppercase text-ink">
                    Work Email *
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="ahmed@company.com"
                    className={inputClass}
                  />
                  {errors.email && (
                    <span className="text-red-500 text-[0.72rem]">{errors.email.message}</span>
                  )}
                </div>
                <div className="flex flex-col gap-[0.42rem]">
                  <label className="font-head text-[0.7rem] font-bold tracking-[0.07em] uppercase text-ink">
                    Phone / WhatsApp
                  </label>
                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder="+971 50 000 0000"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
                <div className="flex flex-col gap-[0.42rem]">
                  <label className="font-head text-[0.7rem] font-bold tracking-[0.07em] uppercase text-ink">
                    Organisation
                  </label>
                  <input
                    {...register("organisation")}
                    type="text"
                    placeholder="Company or Government Entity"
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-[0.42rem]">
                  <label className="font-head text-[0.7rem] font-bold tracking-[0.07em] uppercase text-ink">
                    Region
                  </label>
                  <select {...register("region")} className={inputClass}>
                    <option value="">Select your region…</option>
                    {data.regions.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-[0.42rem]">
                <label className="font-head text-[0.7rem] font-bold tracking-[0.07em] uppercase text-ink">
                  Service of Interest
                </label>
                <select {...register("service")} className={inputClass}>
                  <option value="">Select a service…</option>
                  {data.services.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-[0.42rem]">
                <label className="font-head text-[0.7rem] font-bold tracking-[0.07em] uppercase text-ink">
                  Tell Us About Your Project *
                </label>
                <textarea
                  {...register("message")}
                  placeholder="Describe your challenge, goal or idea. The more context you share, the better prepared our advisors will be for our first call…"
                  className={`${inputClass} min-h-[130px] resize-y`}
                />
                {errors.message && (
                  <span className="text-red-500 text-[0.72rem]">{errors.message.message}</span>
                )}
              </div>

              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="flex items-center justify-center gap-[0.7rem] font-head font-bold text-[0.84rem] tracking-[0.03em] text-white bg-azure border-none rounded-[12px] py-[1.05rem] px-8 cursor-pointer transition-all duration-300 w-full hover:bg-azure-lt hover:-translate-y-0.5 hover:shadow-azure disabled:opacity-80 disabled:cursor-not-allowed"
                style={status === "success" ? { background: "#16a34a" } : {}}
              >
                {status === "success"
                  ? "✓ Sent! We'll be in touch within 24 hours."
                  : status === "loading"
                  ? "Sending…"
                  : "Send My Project Brief →"}
              </button>

              {status === "error" && (
                <p className="text-red-500 text-[0.8rem] text-center">
                  Something went wrong. Please try again or email us directly.
                </p>
              )}

              <p className="text-[0.71rem] text-slate-lt text-center leading-[1.6]">
                All enquiries are treated with strict confidentiality. NDA available on request. By submitting you agree to our Privacy Policy.
              </p>
            </form>
          </ScrollReveal>

          {/* Info */}
          <ScrollReveal delay={2}>
            <div className="flex flex-col gap-6">
              {/* Contact details */}
              <div className="bg-white border border-[rgba(10,15,30,0.09)] rounded-[20px] p-[1.8rem] relative overflow-hidden c-block-accent">
                <div className="text-[0.7rem] font-bold tracking-[0.15em] uppercase text-slate-lt mb-4">
                  Contact Details
                </div>
                {[
                  { icon: "📧", key: "Email", val: data.contactDetails.email },
                  { icon: "📱", key: "WhatsApp / Phone", val: data.contactDetails.phone },
                  { icon: "⏱️", key: "Response Time", val: data.contactDetails.responseTime },
                ].map((row) => (
                  <div key={row.key} className="flex items-start gap-[0.85rem] mb-[0.9rem] last:mb-0">
                    <div className="w-[34px] h-[34px] rounded-[8px] bg-ivory-2 border border-[rgba(10,15,30,0.09)] grid place-items-center text-[0.9rem] flex-shrink-0">
                      {row.icon}
                    </div>
                    <div>
                      <div className="text-[0.68rem] text-slate-lt mb-[0.1rem] uppercase tracking-[0.08em]">
                        {row.key}
                      </div>
                      <div className="text-[0.85rem] font-medium text-ink leading-[1.4]">
                        {row.val}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Global offices */}
              <div className="bg-white border border-[rgba(10,15,30,0.09)] rounded-[20px] p-[1.8rem] relative overflow-hidden c-block-accent">
                <div className="text-[0.7rem] font-bold tracking-[0.15em] uppercase text-slate-lt mb-4">
                  Global Offices
                </div>
                {data.offices.map((office) => (
                  <div key={office.region} className="flex items-start gap-[0.85rem] mb-[0.9rem] last:mb-0">
                    <div className="w-[34px] h-[34px] rounded-[8px] bg-ivory-2 border border-[rgba(10,15,30,0.09)] grid place-items-center text-[0.9rem] flex-shrink-0">
                      {office.flag}
                    </div>
                    <div>
                      <div className="text-[0.68rem] text-slate-lt mb-[0.1rem] uppercase tracking-[0.08em]">
                        {office.region}
                      </div>
                      <div className="text-[0.85rem] font-medium text-ink leading-[1.4]">
                        {office.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick actions */}
              <div className="bg-white border border-[rgba(10,15,30,0.09)] rounded-[20px] p-[1.8rem] relative overflow-hidden c-block-accent">
                <div className="text-[0.7rem] font-bold tracking-[0.15em] uppercase text-slate-lt mb-4">
                  Quick Actions
                </div>
                <div className="flex flex-col gap-[0.7rem]">
                  {data.quickActions.map((action) => (
                    <a
                      key={action.label}
                      href={action.href}
                      className="flex items-center gap-[0.6rem] text-[0.84rem] font-medium text-ink transition-colors duration-200 hover:text-azure"
                    >
                      <div className="w-[30px] h-[30px] rounded-[7px] bg-ivory-2 grid place-items-center text-[0.82rem] flex-shrink-0">
                        {action.icon}
                      </div>
                      {action.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
