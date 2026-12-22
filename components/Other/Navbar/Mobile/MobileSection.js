"use client";
import { useEffect, useState } from "react";

// Mobile
import MainIcon from "../MainIcon";
import MobileLinks from "./MobileLinks";
import HamburgerMenu from "./HamburgerMenu";
import LanguageSwitcher from "../LanguageSwitcher";
import IconLanguageSwitcher from "@/components/Other/IconLanguageSwitcher";
import ThemeToggle from "@/components/Other/ThemeToggle";

import { AnimatePresence, motion } from "framer-motion";

const MobileSection = ({ tNavbar }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // While the menu is open: keep the page behind it still, and close it on
  // Escape or when the screen gets wide enough for the desktop navigation
  useEffect(() => {
    if (!isMenuOpen) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeMenu = () => setIsMenuOpen(false);
    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMenu();
    };

    window.scrollTo(0, 0);
    document.body.style.overflow = "hidden";
    desktop.addEventListener("change", closeMenu);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      desktop.removeEventListener("change", closeMenu);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <MainIcon setIsMenuOpen={setIsMenuOpen} label={tNavbar.home} />

      {/* Hamburger menu icon for mobile */}
      <div className="lg:hidden flex items-center gap-1 min-[360px]:gap-3">
        <ThemeToggle label={tNavbar.toggleTheme} />
        {!isMenuOpen && <IconLanguageSwitcher />}
        <HamburgerMenu
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
          label={isMenuOpen ? tNavbar.closeMenu : tNavbar.openMenu}
        />
      </div>

      {/* Mobile Menu */}
      <AnimatePresence mode="wait">
        {isMenuOpen ? (
          <motion.div
            className={`absolute top-[111px] left-0 w-full h-[calc(100dvh-111px)] overflow-y-auto bg-white dark:bg-background z-50 lg:hidden flex flex-col gap-16 items-center justify-center-safe`}
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
          >
            <div className="mx-auto w-full max-w-[302px] flex flex-col gap-3">
              <div className="space-y-4">
                {/* Language Dropdown */}
                <LanguageSwitcher
                  closeMenu={() => setIsMenuOpen(false)}
                  triggerClassName="mb-4 w-full border-0 border-transparent bg-neutral-50 dark:bg-gray-800 rounded-lg"
                />

                {/* Button 
                <BookNow
                  closeMenu={() => setIsMenuOpen(false)}
                  bookNow={bookNow}
                  buttonClassName="bg-primary-gradient w-full text-base py-3 px-4 gap-2.5 flex items-center justify-center font-bold"
                />
              */}
              </div>
              <MobileLinks setIsMenuOpen={setIsMenuOpen} tNavbar={tNavbar} />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};

export default MobileSection;
