import { Metadata } from "next";
import { Inter } from 'next/font/google';
import ScrollUp from "@/components/Common/ScrollUp";
import { Hero } from '@/components/Hero'
import { PrimaryFeatures } from '@/components/PrimaryFeatures'
import { SecondaryFeatures } from '@/components/SecondaryFeatures'
import { CallToAction } from '@/components/CallToAction'
import { Reviews } from "@/components/Reviews";
import { Pricing } from '@/components/Pricing'
import { Faqs } from '@/components/Faqs'
import "@fortawesome/fontawesome-free/css/all.min.css";
// import { ReviewGrid } from "@/components/Reviews";


export const metadata: Metadata = {
  title: "Abubooing",
  description: "Empowering Your Business with Innovative Solutions.",
};

{/* <link rel="icon" href="/favicon_test.ico"></link> */ }
export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      {/* <PrimaryFeatures /> */}
      <SecondaryFeatures />
      {/* <CallToAction /> */}
      {/* <Reviews /> */}
      {/* <ReviewGrid /> */}
      {/* <Pricing /> */}
      {/* <Faqs /> */}
    </>
  );
}

