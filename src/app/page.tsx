import type { Metadata } from "next";
import { CustomSoftware, Hero, Makers, Services, StartSafely } from "@/components/home/opening";
import { Care, FinalCall, FromCallToLaunch, Questions, Reasons, Supervision, Work } from "@/components/home/evidence";
import { Flight } from "@/components/home/flight";
import { PageMotion } from "@/components/motion/page-motion";
import "@/styles/home.css";
import "@/styles/home-evidence.css";
import "@/styles/home-motion.css";

export const metadata: Metadata = {
  title: { absolute: "Website Development, Repair and Tech Support | Technicians" },
  description:
    "We build, repair and look after business websites, portfolios and web applications. One fixed price in writing before any work starts.",
};

export default function Home() {
  return (
    <div className="home">
      <PageMotion />
      <Hero />
      <StartSafely />
      <CustomSoftware />
      <Services />
      <Work />
      <Flight />
      <Makers />
      <FromCallToLaunch />
      <Reasons />
      <Supervision />
      <Care />
      <Questions />
      <FinalCall />
    </div>
  );
}
