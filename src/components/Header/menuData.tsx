// menuData.ts
import { useTranslations } from 'next-intl';
import { Menu } from "@/types/menu";

const menuData = (): Menu[] => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const t = useTranslations("navbar");

  return [
    // {
    //   id: 1,
    //   title: t("features"),
    //   path: "#secondary-features",
    //   newTab: false,
    // },
    // {
    //   id: 2,
    //   title: t("reviews"),
    //   path: "#reviews",
    //   newTab: false,
    // },
    // {
    //   id: 3,
    //   title: t("pricing"),
    //   path: "#pricing",
    //   newTab: false,
    // },
    // {
    //   id: 4,
    //   title: t("faqs"),
    //   path: "#faqs",
    //   newTab: false,
    // },
    // {
    //   id: 5,
    //   title: t("contactUs"),
    //   path: "#contact",
    //   newTab: false,
    // },
  ];
};

export default menuData;
