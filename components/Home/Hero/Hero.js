import Image from "next/image";
import { useTranslations } from "next-intl";
import { CardImage } from "@/public/images/getImages";

import Title from "./Title";
import DatePick from "./DatePick";

const Hero = () => {
  const tGallery = useTranslations("Gallery");

  return (
    <div className="flex flex-col items-center justify-between lg:flex-row container py-6 lg:py-3">
      {/* Left side */}
      <div className=" w-full max-w-[580px] space-y-6 lg:space-y-8">
        <Title />
        <DatePick />
      </div>

      {/* Right side */}
      <div className="w-full max-w-[609px] py-4 lg:pl-4">
        <Image
          src={CardImage}
          className="mt-4 rounded-2xl h-full w-full animate-in fade-in duration-700 motion-reduce:animate-none"
          alt={tGallery("buildingAlt")}
          priority={true}
          sizes="(min-width: 640px) 593px, calc(100vw - 2rem)"
          quality={90}
        />
      </div>
    </div>
  );
};

export default Hero;
