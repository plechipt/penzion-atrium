import { useTranslations } from "next-intl";

// Attribution required by the Creative Commons BY and BY-SA licences.
// The linked source page states the licence; the tooltip repeats it.
const PhotoCredit = ({ author, source, license }) => {
  const t = useTranslations("PhotoCredit");

  return (
    <p className="mt-1 text-xs text-gray-600">
      {t("photo")}:{" "}
      <a
        href={source}
        target="_blank"
        rel="noopener noreferrer"
        title={`${license}, ${t("edited")}`}
        className="underline hover:text-gray-800"
      >
        {author}
      </a>
    </p>
  );
};

export default PhotoCredit;
