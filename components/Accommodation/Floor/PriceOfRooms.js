import { useTranslations } from "next-intl";
import { formatPrice } from "@/utils/formatPrice";

const PriceOfRooms = ({ stayType, touristPrice, standardPrice, pricePer }) => {
  const tGeneral = useTranslations("General");

  return (
    <div className="flex flex-col gap-8 items-center">
      <div className="flex justify-center gap-12 xl:gap-28">
        <div className="flex flex-col gap-4">
          <p className="text-indigo-900 text-3xl font-bold ">
            {formatPrice(touristPrice)}
          </p>
          <p className="text-black dark:text-white text-xl font-normal">
            {tGeneral("tourist")}
          </p>
        </div>
        {standardPrice !== undefined && stayType !== "group" ? (
          <div className="flex flex-col gap-4">
            <p className="text-indigo-900 text-3xl font-bold ">
              {formatPrice(standardPrice)}
            </p>
            <p className="text-black dark:text-white text-xl font-normal">Standard</p>
          </div>
        ) : null}
      </div>
      <div className="text-gray-500 dark:text-gray-400">{pricePer}</div>
    </div>
  );
};

export default PriceOfRooms;
