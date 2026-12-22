import { useTranslations } from "next-intl";
import { calculatePrice } from "@/utils/calculatePrice";

const pricePerKeys = {
  short: "pricePerDayShortTerm",
  medium: "pricePerDayMediumTerm",
  long: "pricePerMonthLongTerm",
  group: "pricePerPerson",
};

// Prices and their label always follow the current selection
export const useRoomPrice = (stayType, numberOfPeople, numberOfDays) => {
  const tAcc = useTranslations("Accommodation");

  return {
    touristPrice: calculatePrice(
      stayType,
      numberOfPeople,
      "TOURIST",
      numberOfDays
    ),
    // Groups can only stay in tourist rooms
    standardPrice:
      stayType === "group"
        ? undefined
        : calculatePrice(stayType, numberOfPeople, "STANDARD", numberOfDays),
    pricePer: tAcc(pricePerKeys[stayType]),
  };
};
