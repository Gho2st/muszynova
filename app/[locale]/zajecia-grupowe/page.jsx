import { useTranslations } from "next-intl";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata({ locale, path: "/zajecia-grupowe", namespace: "metadata.groupclasses" });
}

export default function Zajecia() {
  const t = useTranslations("groupclasses");
  return (
    <>
      <section className="px-6 xl:px-24 py-16 xl:py-20 2xl:py-32 overflow-x-hidden">
        <h1 className="text-center text-3xl xl:text-5xl mb-16 xl:mb-20 font-bold text-customGold break-words">
          {t("header")}
        </h1>
        <div className="flex justify-center">
          <iframe
            title={t("alt")}
            style={{
              width: "1600px",
              height: "800px",
              maxWidth: "100%",
              display: "inline-block",
            }}
            src="https://muszynova.oos.pl/calendar"
          />
        </div>
      </section>
    </>
  );
}
