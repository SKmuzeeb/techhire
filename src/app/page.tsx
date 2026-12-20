import type { Metadata } from "next";
import { ForYourBusiness, Hero, Prices, Services, StartSafely } from "@/components/home/opening";
import { FinalCall, Questions, Work } from "@/components/home/evidence";
import { Flight } from "@/components/home/flight";
import { siteConfig } from "@/config/site";
import { areaList, lowestPrice } from "@/lib/contact";
import { PageMotion } from "@/components/motion/page-motion";
import "@/styles/home.css";
import "@/styles/home-evidence.css";
import "@/styles/home-motion.css";

export const metadata: Metadata = {
  title: { absolute: `Web Development Company in ${siteConfig.contact.city} | ${siteConfig.name}` },
  description: `We build websites for shops, function halls, restaurants and offices in ${areaList}. From ${lowestPrice}, with one fixed price in writing before any work starts.`,
};

export default function Home() {
  return (
    <div className="home">
      <PageMotion />
      <Hero />
      <Prices />
      <StartSafely />
      <ForYourBusiness />
      <Services />
      <Flight />
      <Work />
      <Questions />
      <FinalCall />
    </div>
  );
}
