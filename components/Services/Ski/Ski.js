import SkiText from "./SkiText";
import ImageEffect from "@/components/Other/ImageEffect";
import PhotoCredit from "@/components/Other/PhotoCredit";
import PhotoCredits from "@/data/PhotoCredits";

import { SkiImage } from "@/public/images/getImages";

const SkiComponent = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center mb-5 gap-6 lg:gap-14">
      {/* Left Part with Image */}
      <div className="w-full lg:max-w-[440px]">
        <ImageEffect
          img={SkiImage.src}
          imgAlt={"Ski Image"}
          divClass={"relative w-full h-72 lg:h-[437px]"}
          imgClass={"w-full h-full object-cover rounded-[10px]"}
          iconClass={"w-12 h-12"}
          iconDivClass={"absolute bottom-2 right-2"}
          sizes="(min-width: 1024px) 780px, max(100vw, 512px)"
        />
        <PhotoCredit {...PhotoCredits.ski} />
      </div>

      {/* Right Part with Meal Details */}
      <SkiText />
    </div>
  );
};

export default SkiComponent;
