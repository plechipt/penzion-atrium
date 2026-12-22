import { getTranslations } from "next-intl/server";
import { getPathname } from "@/navigation";
import { routing } from "@/routing";

// Title, description and language links for one page.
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

  return {
    title: tMetadata(`${page}.title`),
    description: tMetadata(`${page}.description`),
    alternates: { canonical: languages[locale], languages },
  };
};
