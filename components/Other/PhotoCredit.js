import { useTranslations } from "next-intl";

// Attribution required by the Creative Commons BY and BY-SA licences
const PhotoCredit = ({ author, source, license, licenseUrl }) => {
  const t = useTranslations("PhotoCredit");
  const linkClass = "underline hover:text-gray-800";

  return (
    <p className="mt-1 text-xs text-gray-600">
      {t("photo")}:{" "}
      <a
        href={source}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {author}
      </a>
      {", "}
      <a
        href={licenseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {license}
      </a>
      {", "}
      {t("edited")}
    </p>
  );
};

export default PhotoCredit;
