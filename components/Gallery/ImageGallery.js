"use client";
import { useState } from "react";
import Image from "next/image";
import ImageModal from "./ImageModal";
import GalleryData from "@/data/GalleryData";

const ImageGallery = ({ galleryImages }) => {
  const [slideNumber, setSlideNumber] = useState(0);
  const [openModal, setOpenModal] = useState(false);

  const { roomImages, kitchenImages, outsideImages, toiletImages } =
    GalleryData();

  const allImages = [
    ...roomImages,
    ...kitchenImages,
    ...outsideImages,
    ...toiletImages,
  ];

  const prevSlide = () => {
    setSlideNumber((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setSlideNumber((prev) => (prev + 1 === allImages.length ? 0 : prev + 1));
  };

  const handleOpenModal = (index) => {
    setSlideNumber(index);
    setOpenModal(true);
  };

  return (
    <div>
      {openModal && (
        <ImageModal
          allImages={allImages}
          handleCloseModal={() => setOpenModal(false)}
          prevSlide={prevSlide}
          nextSlide={nextSlide}
          slideNumber={slideNumber}
        />
      )}

      <div className="flex flex-wrap gap-2.5  items-center sm:justify-start  justify-center max-w-full mx-auto">
        {galleryImages &&
          galleryImages.map((slide) => (
            <button
              type="button"
              className="sm:w-[265px] cursor-pointer"
              key={slide.index}
              onClick={() => handleOpenModal(slide.index)}
            >
              <Image
                height={310}
                width={573}
                sizes="(min-width: 640px) 265px, 100vw"
                src={slide.src}
                alt={slide.alt}
                className="w-[573px] h-[150px] object-cover  transition-transform duration-200 hover:scale-105"
              />
            </button>
          ))}
      </div>
    </div>
  );
};

export default ImageGallery;
