import { useTranslations } from "next-intl";
import { LocationIcon, PhoneIcon } from "@/public/vectors/getIcons";
import { phoneHref } from "@/data/ContactData";

const ContactLeftSide = () => {
  const tContact = useTranslations("Contact");

  return (
    <div>
      <h2 className="text-black dark:text-white text-xl font-bold leading-relaxed mb-3">
        {tContact("contactInfo")}
      </h2>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <LocationIcon className="w-5 h-5 shrink-0 text-indigo-800" />
          <p className="text-neutral-700 dark:text-neutral-300 text-base font-normal leading-relaxed">
            {tContact("location")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <PhoneIcon className="w-5 h-5 shrink-0 text-indigo-800" />
          <a
            href={phoneHref}
            className="text-neutral-700 dark:text-neutral-300 text-base font-normal leading-relaxed hover:underline inline-block py-2 -my-2"
          >
            {tContact("telephone")}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactLeftSide;
