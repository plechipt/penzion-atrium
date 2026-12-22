import { useTranslations } from "next-intl";
import { Mail, Phone } from "lucide-react";

import { Button } from "@/components/UI/button";
import { emailHref, phoneHref } from "@/data/ContactData";

const ContactActions = () => {
  const tContact = useTranslations("Contact");

  return (
    <div className="mb-8 lg:mb-10 text-center">
      <p className="text-neutral-700 dark:text-neutral-300 text-base mb-4">
        {tContact("bookingHint")}
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        <Button
          asChild
          className="bg-primary-gradient text-base h-12 px-6 gap-2.5 font-bold"
        >
          <a href={phoneHref}>
            <Phone className="w-4 h-4" aria-hidden="true" />
            {tContact("call")}
          </a>
        </Button>
        <Button
          asChild
          variant="outline"
          className="text-base h-12 px-6 gap-2.5 font-bold text-indigo-900 border-indigo-900"
        >
          <a href={emailHref}>
            <Mail className="w-4 h-4" aria-hidden="true" />
            {tContact("writeEmail")}
          </a>
        </Button>
      </div>
    </div>
  );
};

export default ContactActions;
