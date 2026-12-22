import { getPathname } from "@/navigation";
import { routing } from "@/routing";
import { siteUrl } from "@/utils/site";

// Every page in routing.js except the form confirmation
const pages = Object.keys(routing.pathnames).filter(
  (href) => href !== "/success"
);

const pageUrl = (href, locale) => siteUrl + getPathname({ href, locale });

export default function sitemap() {
  return routing.locales.flatMap((locale) =>
    pages.map((href) => ({
      url: pageUrl(href, locale),
      alternates: {
        languages: {
          ...Object.fromEntries(
            routing.locales.map((language) => [
              language,
              pageUrl(href, language),
            ])
          ),
          "x-default": pageUrl(href, routing.defaultLocale),
        },
      },
    }))
  );
}
