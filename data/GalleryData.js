import { useTranslations } from "next-intl";
import {
  Room1TImage,
  Room1SImage,
  Room2TImage,
  Room2SImage,
  Room3TImage,
  Room3TImage2,
  Room4TImage,
  Room4SImage,
  Room5TImage,
  Room6TImage,
  Room7TImage,
} from "@/public/images/getImages";

import {
  BottomKitchenImage,
  UpperKitchenImage,
} from "@/public/images/getImages";

import {
  WC1Image,
  WC2Image,
  WC3Image,
  WC4Image,
  WC5Image,
  WC6Image,
} from "@/public/images/getImages";

import {
  FrontImage,
  FrontMainImage,
  PlaygroundImage,
  EntranceImage,
} from "@/public/images/getImages";

const GalleryData = () => {
  const tGallery = useTranslations("Gallery");
  const tGeneral = useTranslations("General");

  const roomImages = [
    {
      src: Room1TImage,
      alt: tGallery("roomAlt", { beds: 1 }) + " – " + tGeneral("tourist"),
      index: 0,
    },
    {
      src: Room1SImage,
      alt: tGallery("roomAlt", { beds: 1 }) + " – " + "Standard",
      index: 1,
    },
    {
      src: Room2TImage,
      alt: tGallery("roomAlt", { beds: 2 }) + " – " + tGeneral("tourist"),
      index: 2,
    },
    {
      src: Room2SImage,
      alt: tGallery("roomAlt", { beds: 2 }) + " – " + "Standard",
      index: 3,
    },
    {
      src: Room3TImage,
      alt: tGallery("roomAlt", { beds: 3 }) + " – " + tGeneral("tourist"),
      index: 4,
    },
    {
      src: Room3TImage2,
      alt: tGallery("roomAlt", { beds: 3 }),
      index: 5,
    },
    {
      src: Room4TImage,
      alt: tGallery("roomAlt", { beds: 4 }) + " – " + tGeneral("tourist"),
      index: 6,
    },
    {
      src: Room4SImage,
      alt: tGallery("roomAlt", { beds: 4 }) + " – " + "Standard",
      index: 7,
    },
  ];

  const kitchenImages = [
    {
      src: BottomKitchenImage,
      alt: tGallery("lowerKitchenAlt"),
      index: 8,
    },
    {
      src: UpperKitchenImage,
      alt: tGallery("upperKitchenAlt"),
      index: 9,
    },
  ];

  const outsideImages = [
    {
      src: FrontImage,
      alt: tGallery("frontAlt"),
      index: 10,
    },
    {
      src: FrontMainImage,
      alt: tGallery("buildingAlt"),
      index: 11,
    },
    {
      src: PlaygroundImage,
      alt: tGallery("gardenAlt"),
      index: 12,
    },
    {
      src: EntranceImage,
      alt: tGallery("gateAlt"),
      index: 13,
    },
  ];

  const toiletImages = [
    {
      src: WC1Image,
      alt: "WC 1",
      index: 14,
    },
    {
      src: WC2Image,
      alt: "WC 2",
      index: 15,
    },
    {
      src: WC3Image,
      alt: "WC 3",
      index: 16,
    },
   
    {
      src: WC5Image,
      alt: "WC 4",
      index: 17,
    },
    {
      src: WC6Image,
      alt: "WC 5",
      index: 18,
    },
  ];

  return { roomImages, kitchenImages, outsideImages, toiletImages };
};

export default GalleryData;
