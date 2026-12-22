"use client";
import { useContext } from "react";

import { useTranslations } from "next-intl";

import Dropdown from "@/components/Other/Dropdown";
import { AppContext } from "@/app/[locale]/providers";

const shortTermPeople = [1, 2, 3, 4, 5, 6, 7, 8];
const mediumTermPeople = [1, 2, 3, 4];
const longTermPeople = [1, 2, 3];
const groupPeople = ["10-19", "20+"];

const DropdownButton = ({
  divClass,
  setNumberOfPeople,
  setPeopleOptions,
  setNumberOfDays,
  stayType,
  setStayType,
}) => {
  const { setStay } = useContext(AppContext);

  const tAcc = useTranslations("Accommodation");
  const options = [
    tAcc("shortTermStay"),
    tAcc("mediumTermStay"),
    tAcc("longTermStay"),
    tAcc("groupStay"),
  ];

  const stayTypes = ["short", "medium", "long", "group"];

  const onInputClick = (value) => {
    setStay(value);
    setNumberOfPeople(1);

    if (value == options[0]) {
      setStayType("short");
      setPeopleOptions(shortTermPeople);
    }
    if (value == options[1]) {
      setStayType("medium");
      setPeopleOptions(mediumTermPeople);
    }
    if (value == options[2]) {
      setStayType("long");
      setPeopleOptions(longTermPeople);
    }
    if (value == options[3]) {
      setNumberOfDays("1");
      setNumberOfPeople("10-19");
      setStayType("group");
      setPeopleOptions(groupPeople);
    }
  };

  return (
    <div className={divClass}>
      <Dropdown
        label={tAcc("stayLabel")}
        options={options}
        value={options[stayTypes.indexOf(stayType)]}
        onChange={(value) => onInputClick(value)}
        divClass={"relative"}
      />
    </div>
  );
};

export default DropdownButton;
