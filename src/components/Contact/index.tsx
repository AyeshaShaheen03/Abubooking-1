import { useTranslations, useLocale } from "next-intl";
import SectionTitle from "../Common/SectionTitle"; // Import the SectionTitle

const Contact = () => {
  const t = useTranslations("Contact");
  const locale = useLocale();

  return (
    <section id="contact" className="my-20 ">
      <div className={`p-0 container w-full ${locale === "ar" ? "rtl" : ""}`}>
        <div className="flex flex-wrap justify-center">
          {/* Contact Info Box */}
          <div className="w-full text-center border-2 rounded-md shadow-lg transition-shadow duration-300 hover:shadow-2xl bg-white p-20">
            <SectionTitle title={t("title")} paragraph="" center mb="30px" />
            <div className="space-y-6">
              {/* Email */}
              <div className="flex items-center  space-x-4 justify-center align-middle">
                <span className="text-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-6 h-6 email-logo"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M16 12h6M6 12H0M22 12l-10 10M2 12l10 10m0 0l10-10m0-10H2m20 0l-10-10m10 10L2 2m0 10h20"
                    />
                  </svg>
                </span>
                <p className="md:text-lg text-base text-gray-700 ">
                  <a href={`mailto:${t("email")}`} className="underline hover:text-primary">
                    {t("email")}
                  </a>
                </p>
              </div>

              {/* Address */}
              <div className="flex items-center space-x-4 justify-center align-middle">
                <span className="text-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-6 h-6 sm:mb-0 mb-2  email-logo"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 2C8.134 2 5 5.134 5 9c0 5.186 7 13 7 13s7-7.814 7-13c0-3.866-3.134-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"
                    />
                  </svg>
                </span>
                <p className="md:text-lg text-base text-gray-700 ">
                  <a
                    href={`https://maps.google.com/?q=${t("address")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-primary"
                  >
                    {t("address")}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
