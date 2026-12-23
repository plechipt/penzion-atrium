import { USFlag, CzechFlag, GermanFlag, PolishFlag } from "@/public/vectors/getIcons";

const NavbarData = () => {
  const languagesDesktop = [
    {
      code: "cs",
      name: "CZ",
      icon: CzechFlag,
      flag: (
        <div className="w-5 h-5 flex items-center justify-center rounded-full overflow-hidden border border-black/15 dark:border-white/20">
          <CzechFlag className="w-full h-full" aria-hidden="true" />
        </div>
      ),
    },
    {
      code: "en",
      name: "EN",
      icon: USFlag,
      flag: (
        <div className="w-5 h-5 flex items-center justify-center rounded-full overflow-hidden border border-black/15 dark:border-white/20">
          <USFlag className="w-full h-full" aria-hidden="true" />
        </div>
      ),
    },
    {
      code: "de",
      name: "DE",
      icon: GermanFlag,
      flag: (
        <div className="w-5 h-5 flex items-center justify-center rounded-full overflow-hidden border border-black/15 dark:border-white/20">
          <GermanFlag className="w-full h-full" aria-hidden="true" />
        </div>
      ),
    },
    {
      code: "pl",
      name: "PL",
      icon: PolishFlag,
      flag: (
        <div className="w-5 h-5 flex items-center justify-center rounded-full overflow-hidden border border-black/15 dark:border-white/20">
          <PolishFlag className="w-full h-full" aria-hidden="true" />
        </div>
      ),
    },
  ];

  return { languagesDesktop };
};

export default NavbarData;
