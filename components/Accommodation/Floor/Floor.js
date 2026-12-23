"use client";
import { useState, useContext } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { Button } from "@/components/UI/button";
import { BookNowIcon } from "@/public/vectors/getIcons";

import PriceOfRooms from "./PriceOfRooms";
import NumberOfPeople from "../NumberOfPeople";
import DropdownButton from "../DropdownButton";
import RoomImages from "../RoomImages";
import AmountOfDays from "../AmountOfDays";
import { useRoomPrice } from "../useRoomPrice";

import { AppContext } from "@/app/[locale]/providers";

const CustomComponent = () => {
  const tAcc = useTranslations("Accommodation");

  let {
    people: numberOfPeople,
    setPeople: setNumberOfPeople,
    stayType,
    setStayType,
    peopleOptions,
    setPeopleOptions,
  } = useContext(AppContext);

  const [numberOfDays, setNumberOfDays] = useState("1");
  const [daysOptions, setDaysOptions] = useState(["1", "2"]); // 3 and more days

  const { touristPrice, standardPrice, pricePer } = useRoomPrice(
    stayType,
    numberOfPeople,
    numberOfDays
  );

  return (
    <div id="choose-room" className="container">
      <div className="w-full hidden lg:block">
        {/* Heading and Subtext */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-6 mt-4">
            {tAcc("chooseRoomTitle")}
          </h2>
          <p className="text-gray-500 dark:text-gray-400">{tAcc("groundFloor")}</p>
          <p className="mt-1 text-gray-500 dark:text-gray-400">{tAcc("firstFloor")}</p>
        </div>

        <div className="flex items-center w-full justify-between p-6 border rounded-lg shadow">
          {/* If stay type is group disable the image and show amount of days input */}
          {stayType === "group" ? (
            <AmountOfDays
              numberOfDays={numberOfDays}
              setNumberOfDays={setNumberOfDays}
              daysOptions={daysOptions}
              containerClass={"flex flex-col gap-4"}
              pClass={"text-2xl font-bold text-indigo-900"}
              divClass={"flex items-center gap-1"}
            />
          ) : (
            <RoomImages
              numberOfPeople={numberOfPeople}
              divClass={"max-w-[240px] h-[150px] w-full relative group"}
            />
          )}

          {/* Element 2: Text with Icon */}
          <NumberOfPeople
            type="desktop"
            stayType={stayType}
            numberOfPeople={numberOfPeople}
            setNumberOfPeople={setNumberOfPeople}
            peopleOptions={peopleOptions}
            setNumberOfDays={setNumberOfDays}
            containerClass={"flex flex-col gap-4"}
            pClass={"text-2xl font-bold text-indigo-900"}
            divClass={"flex items-center gap-1"}
          />

          {/* Element 3: Vertical Line */}
          <div className="border h-36"></div>

          {/* Element 4 and 5: Text and Subtext */}
          <PriceOfRooms
            stayType={stayType}
            touristPrice={touristPrice}
            standardPrice={standardPrice}
            pricePer={pricePer}
          />

          {/* Element 6: Dropdown and booking button */}
          <div className="flex flex-col gap-4">
            <DropdownButton
              setNumberOfPeople={setNumberOfPeople}
              setPeopleOptions={setPeopleOptions}
              stayType={stayType}
              setStayType={setStayType}
              setNumberOfDays={setNumberOfDays}
            />
            <Button
              asChild
              className="bg-primary-gradient text-base py-3 px-4 gap-2.5 font-bold w-full"
            >
              <Link href="/contact">
                <BookNowIcon className="w-4 h-4" />
                {tAcc("bookNow")}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomComponent;
