import { SMSIcon } from "@/public/vectors/getIcons";
import { useTranslations } from "next-intl";
import { emailHref } from "@/data/ContactData";

const ContactRightSide = () => {
  const tContact = useTranslations("Contact");

  return (
    <div>
      <h2 className="text-black dark:text-white text-xl font-bold leading-relaxed mb-3">
        {tContact("emails")}
      </h2>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <SMSIcon className="w-5 h-5 text-indigo-800" />
          <a
            href={emailHref}
            className="text-neutral-700 dark:text-neutral-300 text-base font-normal leading-relaxed hover:underline inline-block py-2 -my-2"
          >
            {tContact("primaryEmail")}
          </a>
        </div>
        {/*
        <div className="flex items-center gap-2">
          <SMSIcon className="w-5 h-5 text-indigo-800" />
          <p className="text-neutral-500 text-base font-normal leading-relaxed">
            penzionatrium@seznam.cz
          </p>
        </div>
          */}
      </div>
    </div>
  );
};

export default ContactRightSide;
