import { Menu, X } from "lucide-react";

const HamburgerMenu = ({ isMenuOpen, setIsMenuOpen, label }) => {
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="lg:hidden relative">
      <button
        type="button"
        className="block p-1.5 -m-1.5 text-neutral-700 dark:text-neutral-300"
        onClick={toggleMenu}
        aria-label={label}
        aria-expanded={isMenuOpen}
      >
        {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
      </button>
    </div>
  );
};

export default HamburgerMenu;
