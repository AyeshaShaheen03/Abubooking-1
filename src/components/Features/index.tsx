import SectionTitle from "../Common/SectionTitle";
import SingleFeature from "./SingleFeature";
import { useTranslations, useLocale } from "next-intl";
import featuresData from "./featuresData";
import LocaleSelection from "../locale-selection";

const Features = () => {
  const t = useTranslations("Features");
  const locale = useLocale();

  return (
    <section id="features" className="py-16 mt-3">
      <div className={`container ${locale === "ar" ? "rtl" : ""}`}>
        <SectionTitle title={t("title")} paragraph={t("desc")} center />

        <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {featuresData.map((feature) => (
            <SingleFeature key={feature.id} feature={feature} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;