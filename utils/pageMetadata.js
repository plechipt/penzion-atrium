import { getTranslations } from "next-intl/server";
import { getPathname } from "@/navigation";
import { routing } from "@/routing";
import { shareImage, siteName } from "@/utils/site";

const openGraphLocales = {
  cs: "cs_CZ",
  en: "en_US",
  de: "de_DE",
  pl: "pl_PL",
};

// Title, description, language links and share preview for one page.
// "page" is the key in the "Metadata" translations, "href" the path in routing.js
export const pageMetadata = async (params, page, href) => {
  const { locale } = await params;
  const tMetadata = await getTranslations({ locale, namespace: "Metadata" });

  const languages = Object.fromEntries(
    routing.locales.map((language) => [
      language,
      getPathname({ href, locale: language }),
    ])
  );

  const title = tMetadata(`${page}.title`);
  const description = tMetadata(`${page}.description`);

  return {
    title,
    description,
    alternates: {
      canonical: languages[locale],
      languages: {
        ...languages,
        "x-default": languages[routing.defaultLocale],
      },
    },
    openGraph: {
      type: "website",
      siteName,
      title,
      description,
      url: languages[locale],
      locale: openGraphLocales[locale],
      alternateLocale: routing.locales
        .filter((language) => language !== locale)
        .map((language) => openGraphLocales[language]),
      images: [
        {
          url: shareImage,
          width: 1200,
          height: 630,
          alt: tMetadata("shareImageAlt"),
        },
      ],
    },
    twitter: { card: "summary_large_image" },
  };
};
