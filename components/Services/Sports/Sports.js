import SportsText from "./SportsText";
import { useTranslations } from "next-intl";
import ImageEffect from "@/components/Other/ImageEffect";

import { KomendaImage } from "@/public/images/getImages";

const Sports = () => {
  const tServices = useTranslations("Services");

  return (
    <div className="flex flex-col md:flex-row items-center mb-4 md:mb-10 lg:mb-4 gap-6 md:gap-8 lg:gap-14">
      {/* Left Part with Image */}
      <ImageEffect
        img={KomendaImage.src}
        imgAlt={tServices("sportsAlt")}
        divClass={"relative w-full md:max-w-[300px] lg:max-w-[440px] h-72 md:h-80 lg:h-[437px]"}
        imgClass={"w-full h-full object-cover rounded-[10px]"}
        iconClass={"w-12 h-12"}
        iconDivClass={"absolute bottom-2 right-2"}
      />

      {/* Right Part with Meal Details */}
      <SportsText />
    </div>
  );
};

export default Sports;
