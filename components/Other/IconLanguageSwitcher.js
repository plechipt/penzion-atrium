"use client";
import { useState } from "react";

import Image from "next/image";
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
        aria-expanded={expanded}
      >
        <Image
          className="border-2 border-indigo-900 rounded-full w-full h-full"
          src={currentLanguage[0].icon}
          alt={currentLanguage[0].name}
        />
      </button>
      {expanded && (
        <div className="absolute top-full left-0 z-40 flex flex-col">
          {otherLanguages.map((language) => (
            <button
              key={language.code}
              type="button"
              className="block w-11 h-11 p-1"
              onClick={() => switchLanguage(language.code)}
            >
              <Image
                src={language.icon}
                alt={language.name}
                className="rounded-full border-2 border-indigo-900 w-full h-full"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default IconLanguageSwitcher;
