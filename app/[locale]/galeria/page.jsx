import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link } from "@/i18n/routing";

import { routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/galeria", namespace: "metadata.gallery" });
}

export default function Galeria() {
  const t = useTranslations("gallery");
  return (
    <>
      <section className="px-6 xl:px-24 py-16 xl:py-20 2xl:py-32 ">
        <h1 className="text-4xl xl:text-5xl font-bold text-customGold text-center mb-16 xl:mb-20">
          {t("header")}
        </h1>
        <div className="flex flex-col sm:flex-row justify-center gap-x-10 gap-y-10 sm:gap-y-0">
          <Link
            className="w-3/3 sm:w-1/3 hover:scale-105 transition-all ease-in-out duration-300"
            href={"/galeria/park"}
          >
            <div>
              <Image
                src="/galeria/park.webp"
                width={100}
                height={100}
                layout="responsive"
                alt={t("alt.1")}
              />
            </div>
          </Link>
          <Link
            className="w-3/3 sm:w-1/3 hover:scale-105 transition-all ease-in-out duration-300"
            href={"/galeria/restauracja"}
          >
            <div>
              <Image
                src="/galeria/restauracja.webp"
                width={100}
                height={100}
                layout="responsive"
                alt={t("alt.2")}
              />
            </div>
          </Link>
        </div>
      </section>
    </>
  );
}
