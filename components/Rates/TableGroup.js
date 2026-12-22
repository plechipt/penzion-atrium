import { useTranslations } from "next-intl";
import { formatPrice } from "@/utils/formatPrice";

const TableGroup = ({ type, typeOfStay, standard }) => {
  const tAcc = useTranslations("Accommodation");

  const groupListBig = type.TOURIST["20+"];
  const groupListSmall = type.TOURIST["10-19"];

  return (
    <div className="md:mb-6 mb-10 w-full w-[55%] justify-center align-center m-auto relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-600 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
          <tr>
            <th scope="col" className="px-3 sm:px-6 md:px-3 xl:px-6 py-3">
              {typeOfStay}
            </th>
            <th scope="col" className="px-3 sm:px-6 md:px-3 xl:px-6 py-3">
              {tAcc("oneDay")}
            </th>
            <th scope="col" className="px-3 sm:px-6 md:px-3 xl:px-6 py-3">
              {tAcc("twoOrMoreDays")}
            </th>
          </tr>
        </thead>
        <tbody>
          <>
            <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
              <td className="px-3 sm:px-6 md:px-3 xl:px-6 py-4">10-19 {tAcc("people")}</td>
              <td className="px-3 sm:px-6 md:px-3 xl:px-6 py-4 whitespace-nowrap font-semibold text-neutral-800 dark:text-neutral-100">{formatPrice(groupListSmall[1])}</td>
              <td className="px-3 sm:px-6 md:px-3 xl:px-6 py-4 whitespace-nowrap font-semibold text-neutral-800 dark:text-neutral-100">{formatPrice(groupListSmall[0])}</td>
            </tr>
            <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
              <td className="px-3 sm:px-6 md:px-3 xl:px-6 py-4">20+ {tAcc("people")}</td>
              <td className="px-3 sm:px-6 md:px-3 xl:px-6 py-4 whitespace-nowrap font-semibold text-neutral-800 dark:text-neutral-100">{formatPrice(groupListBig[1])}</td>
              <td className="px-3 sm:px-6 md:px-3 xl:px-6 py-4 whitespace-nowrap font-semibold text-neutral-800 dark:text-neutral-100">{formatPrice(groupListBig[0])}</td>
            </tr>
          </>
        </tbody>
      </table>
    </div>
  );
};

export default TableGroup;
