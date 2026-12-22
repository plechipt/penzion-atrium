import { useTranslations } from "next-intl";
import { LocationIcon, PhoneIcon, SMSIcon } from "@/public/vectors/getIcons";
import { emailHref, phoneHref } from "@/data/ContactData";

const ContactDetails = () => {
  const tContact = useTranslations("Contact");

  return (
    <div className="mt-10 w-full lg:hidden">
      <h2 className="text-black dark:text-white text-base font-bold leading-relaxed mb-3 text-center">
        {tContact("contactInfo")}
      </h2>

      <div className="space-y-8 text-center">
        <div className="space-y-2">
          <div className="flex justify-center gap-2">
            <LocationIcon className="w-5 h-5 text-indigo-800" />
            <p className="text-neutral-700 dark:text-neutral-300 text-base font-normal leading-relaxed">
              {tContact("location")}
            </p>
          </div>
          <div className="flex justify-center gap-2">
            <PhoneIcon className="w-5 h-5 text-indigo-800" />
            <a
              href={phoneHref}
              className="text-neutral-700 dark:text-neutral-300 text-base font-normal leading-relaxed hover:underline inline-block py-2 -my-2"
            >
              {tContact("telephone")}
            </a>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-black dark:text-white text-base font-bold leading-relaxed mb-3 text-center">
            {tContact("emails")}
          </h2>
          <div className="flex justify-center gap-2">
            <SMSIcon className="w-5 h-5 text-indigo-800" />
            <a
              href={emailHref}
              className="text-neutral-700 dark:text-neutral-300 text-base font-normal leading-relaxed hover:underline inline-block py-2 -my-2"
            >
              {tContact("primaryEmail")}
            </a>
          </div>
          <div className="flex justify-center gap-2">
            {/*
            <SMSIcon className="w-5 h-5 text-indigo-800" />
            <p className="text-neutral-500 text-base font-normal leading-relaxed">
              penzionatrium@seznam.cz
            </p>
            */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
