"use client";
import { useState } from "react";

import { useLocale } from "next-intl";
import NavbarData from "@/data/NavbarData";
import { useRouter, usePathname } from "@/navigation";

const IconLanguageSwitcher = () => {
  const locale = useLocale();
  const router = useRouter();
  const pathName = usePathname();

  const [expanded, setExpanded] = useState(false);

  const { languagesDesktop } = NavbarData();

  const currentLanguage = languagesDesktop.filter(
    (language) => language.code === locale
  );
  const otherLanguages = languagesDesktop.filter(
    (language) => language.code !== locale
  );

  const CurrentFlag = currentLanguage[0].icon;

  const toggleExpanded = () => {
    setExpanded(!expanded);
  };

  const switchLanguage = (language) => {
    router.push(pathName, { locale: language });
  };

  return (
    <div className="relative">
      <button
        type="button"
        className="block w-11 h-11 p-1"
        onClick={toggleExpanded}
        aria-label={currentLanguage[0].name}
        aria-expanded={expanded}
      >
        <CurrentFlag
          className="border-2 border-indigo-900 rounded-full w-full h-full"
          aria-hidden="true"
        />
      </button>
      {expanded && (
        <div className="absolute top-full left-0 z-40 flex flex-col">
          {otherLanguages.map((language) => (
            <button
              key={language.code}
              type="button"
              className="block w-11 h-11 p-1"
              aria-label={language.name}
              onClick={() => switchLanguage(language.code)}
            >
              <language.icon
                className="rounded-full border-2 border-indigo-900 w-full h-full"
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default IconLanguageSwitcher;
