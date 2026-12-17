import Hero from "../Homepage/Hero";
import About from "../Homepage/About";
import Services from "../Homepage/Services";
import Restaurant from "../Homepage/Restaurant";
import VirtualTour from "../Homepage/VirtualTour";
import Reviews from "../Homepage/Reviews";
import FacebookPosts from "../Homepage/FacebookPosts";
import { pageMetadata } from "@/lib/seo";
import LocalBusinessJsonLd from "../UI/LocalBusinessJsonLd";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/", namespace: "metadata.homepage" });
}

export default function Home() {
  return (
    <>
      <LocalBusinessJsonLd />
      <Hero />
      <About />
      <Services />
      <Restaurant />
      <FacebookPosts />
      <Reviews />
      <VirtualTour />
    </>
  );
}
