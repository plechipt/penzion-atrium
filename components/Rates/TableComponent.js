import { Link } from "@/navigation";
import { useTranslations } from "next-intl";
import { formatPrice } from "@/utils/formatPrice";

const TableComponent = ({ type, typeOfStay, standard }) => {
  const tGeneral = useTranslations("General");
  const tAcc = useTranslations("Accommodation");

  return (
    <div className="md:mb-6 mb-8 w-full w-[55%] justify-center align-center m-auto relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-600 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-200">
          <tr>
            <th scope="col" className="px-3 sm:px-6 md:px-3 xl:px-6 py-3">
              {typeOfStay}
            </th>
            <th scope="col" className="px-3 sm:px-6 md:px-3 xl:px-6 py-3">
              <Link href="/accommodation">{tGeneral("tourist")}</Link>
            </th>
            <th scope="col" className="px-3 sm:px-6 md:px-3 xl:px-6 py-3">
              <Link href="/accommodation">STANDARD</Link>
            </th>
          </tr>
        </thead>
        <tbody>
          {type.TOURIST.map((touristPrice, index) => (
            <tr
              key={index}
              className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700"
            >
              <td className="px-3 sm:px-6 md:px-3 xl:px-6 py-4">
                {index + 1}{" "}
                {index !== 0
                  ? tAcc("moreBedroom", { count: index + 1 })
                  : tAcc("bedroom")}
              </td>
              <td className="px-3 sm:px-6 md:px-3 xl:px-6 py-4 whitespace-nowrap font-semibold text-neutral-800 dark:text-neutral-100">{formatPrice(touristPrice)}</td>
              <td className="px-3 sm:px-6 md:px-3 xl:px-6 py-4 whitespace-nowrap font-semibold text-neutral-800 dark:text-neutral-100">
                {standard[index] !== undefined ? formatPrice(standard[index]) : "–"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableComponent;
