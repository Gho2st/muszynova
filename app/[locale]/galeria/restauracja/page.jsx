import { useTranslations } from "next-intl";
import ImagesR from "./Images";

import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/galeria/restauracja", namespace: "metadata.restaurantgallery" });
}

export default function GalleryRestaurant() {
  const t = useTranslations("gallery");
  return (
    <div className="px-6 xl:px-24 py-16 xl:py-24 2xl:py-32 ">
      <h1 className="text-3xl xl:text-5xl font-bold text-customGold text-center mb-16 xl:mb-20">
        {t("header2")}
      </h1>
      <ImagesR />
    </div>
  );
}
