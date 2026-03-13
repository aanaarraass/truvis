import { Suspense } from "react";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import WhyTruVis from "@/components/sections/WhyTruVis";
import GlobalPresence from "@/components/sections/GlobalPresence";
import CtaBand from "@/components/sections/CtaBand";
import Contact from "@/components/sections/Contact";
import {
  getHomepageData,
  getNavigationData,
  getFooterData,
} from "@/sanity/lib/queries";
import { fallbackData } from "@/lib/fallback-data";

export const revalidate = 60;

export default async function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  const [homepageData, navigationData, footerData] = await Promise.allSettled([
    getHomepageData(locale),
    getNavigationData(locale),
    getFooterData(locale),
  ]);

  const homepage =
    homepageData.status === "fulfilled" && homepageData.value
      ? homepageData.value
      : fallbackData.homepage;

  const navigation =
    navigationData.status === "fulfilled" && navigationData.value
      ? navigationData.value
      : fallbackData.navigation;

  const footer =
    footerData.status === "fulfilled" && footerData.value
      ? footerData.value
      : fallbackData.footer;

  return (
    <>
      <AnnouncementBar data={homepage.announcementBar} />
      <Header navigation={navigation} locale={locale} />
      <main>
        <Hero data={homepage.hero} />
        <TrustStrip data={homepage.trustStrip} />
        <About data={homepage.about} />
        <Services data={homepage.services} />
        <Industries data={homepage.industries} />
        <Process data={homepage.process} />
        <Testimonials data={homepage.testimonials} />
        <WhyTruVis data={homepage.whyTruvis} />
        <GlobalPresence data={homepage.offices} />
        <CtaBand data={homepage.ctaBand} />
        <Contact data={homepage.contact} />
      </main>
      <Footer data={footer} />
    </>
  );
}
