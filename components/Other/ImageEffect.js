import Image from "next/image";
import { useTranslations } from "next-intl";
import { ImageIcon } from "@/public/images/getImages";

const ImageEffect = ({
  img,
  imgAlt,
  divClass,
  imgClass,
  iconClass,
  iconDivClass,
  sizes = "100vw",
  quality = 75,
}) => {
  const tGallery = useTranslations("Gallery");

  return (
    <div className={divClass}>
      <Image
        width="0"
        height="0"
        sizes={sizes}
        quality={quality}
        src={img}
        alt={imgAlt}
        className={imgClass}
      />

      {/* The whole photo opens the full size, the icon in the corner hints at it */}
      <a href={img} target="_blank" className="group absolute inset-0">
        <span className={iconDivClass}>
          <Image
            width="0"
            height="0"
            sizes="100vw"
            src={ImageIcon}
            alt={`${tGallery("openPhoto")}: ${imgAlt}`}
            className={`${iconClass} transition-transform group-hover:scale-110`}
          />
        </span>
      </a>
    </div>
  );
};

export default ImageEffect;
