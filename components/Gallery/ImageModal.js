import { useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import { useTranslations } from "next-intl";

import {
  faCircleChevronLeft,
  faCircleChevronRight,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";

const ImageModal = ({
  allImages,
  handleCloseModal,
  prevSlide,
  nextSlide,
  slideNumber,
}) => {
  const tGallery = useTranslations("Gallery");
  const dialogRef = useRef(null);

  // The native dialog keeps focus inside, closes on Escape and returns focus
  // to the clicked photo
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === "a" || event.key === "ArrowLeft") {
      prevSlide();
    } else if (event.key === "d" || event.key === "ArrowRight") {
      nextSlide();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={tGallery("title")}
      onClose={handleCloseModal}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-[999] m-0 w-full h-full max-w-none max-h-none bg-black/80 backdrop:bg-transparent flex items-center justify-center"
    >
      <button
        type="button"
        aria-label={tGallery("close")}
        className="absolute z-10 top-5 right-5 sm:top-10 sm:right-10 text-5xl text-white opacity-60 hover:opacity-100 focus-visible:opacity-100"
        onClick={() => dialogRef.current.close()}
      >
        <FontAwesomeIcon icon={faCircleXmark} className="block" />
      </button>
      <button
        type="button"
        aria-label={tGallery("previous")}
        className="absolute z-10 sm:left-10 left-8 sm:text-5xl text-4xl text-white sm:opacity-60 hover:opacity-100 focus-visible:opacity-100"
        onClick={prevSlide}
      >
        <FontAwesomeIcon icon={faCircleChevronLeft} className="block" />
      </button>
      <button
        type="button"
        aria-label={tGallery("next")}
        className="absolute z-10 sm:right-10 right-8 sm:text-5xl text-4xl text-white sm:opacity-60 hover:opacity-100 focus-visible:opacity-100"
        onClick={nextSlide}
      >
        <FontAwesomeIcon icon={faCircleChevronRight} className="block" />
      </button>
      <div className="w-[calc(100%-40px)] h-[calc(100%-40px)] flex items-center justify-center">
        <Image
          className="object-contain h-full pointer-events-none select-none"
          src={allImages[slideNumber].src}
          alt={allImages[slideNumber].alt}
        />
      </div>
    </dialog>
  );
};

export default ImageModal;
