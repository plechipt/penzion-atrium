import Link from "next/link";
import ImageEffect from "@/components/Other/ImageEffect";
import PhotoCredit from "@/components/Other/PhotoCredit";

const SurroundingElement = ({
  reverse,
  large_img,
  credit,
  imgPosition = "object-center",
  heading,
  text,
  link,
}) => {
  const flexDirectionClass = reverse
    ? "flex-col lg:flex-row-reverse"
    : " lg:flex-row flex-col";

  return (
    <div
      className={` flex ${flexDirectionClass} gap-4 lg:gap-12 items-center justify-between py-6 lg:py-4`}
    >
      <div className="w-full lg:max-w-[660px]">
        <ImageEffect
          img={large_img}
          imgAlt={heading}
          divClass={"relative w-full lg:h-[310px]"}
          imgClass={`w-full h-full object-cover ${imgPosition} rounded-[10px]`}
          iconClass={"w-12 h-12"}
          iconDivClass={"absolute bottom-2 right-2"}
          sizes="(min-width: 1024px) 660px, 100vw"
        />
        {credit && <PhotoCredit {...credit} />}
      </div>

      <div className="w-full lg:w-1/2">
        <h2 className="text-2xl font-bold mb-2 text-center md:text-start">
          <Link href={link} target="_blank">
            {heading}
          </Link>
        </h2>
        <p className="text-gray-600 text-base">{text}</p>
      </div>
    </div>
  );
};

export default SurroundingElement;
