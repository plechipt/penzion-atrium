import { useLocale, useTranslations } from "next-intl";
import { getPathname } from "@/navigation";
import { shareImage, siteName, siteUrl } from "@/utils/site";

// Business details for search engines (schema.org), not visible on the page.
// Keep them in line with what the site itself says.
const StructuredData = () => {
  const locale = useLocale();
  const tHome = useTranslations("Home");
  const tMetadata = useTranslations("Metadata");

  const amenities = ["wifi", "parking", "garden", "wheelchair", "tv"];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${siteUrl}/#business`,
    name: siteName,
    description: tMetadata("home.description"),
    url: siteUrl + getPathname({ href: "/", locale }),
    image: siteUrl + shareImage,
    telephone: "+420731415455",
    email: "ubytovani@penziontrutnov.cz",
    priceRange: tHome("beds"),
    address: {
      "@type": "PostalAddress",
      streetAddress: "Žižkova 504",
      postalCode: "541 01",
      addressLocality: "Trutnov",
      addressCountry: "CZ",
    },
    hasMap: "https://www.google.com/maps?cid=16183160187850341247",
    sameAs: [
      "https://www.facebook.com/penzionatriumtrutnov",
      "https://www.instagram.com/penzionatriumtrutnov",
    ],
    amenityFeature: amenities.map((amenity) => ({
      "@type": "LocationFeatureSpecification",
      name: tHome(amenity),
      value: true,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
};

export default StructuredData;
