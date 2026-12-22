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

      {/* Icon at Bottom Left Corner */}
      <div className={iconDivClass}>
        <a href={img} target="_blank">
          <Image
            width="0"
            height="0"
            sizes="100vw"
            src={ImageIcon}
            alt={`${tGallery("openPhoto")}: ${imgAlt}`}
            className={iconClass}
          />
        </a>
      </div>
    </div>
  );
};

export default ImageEffect;
