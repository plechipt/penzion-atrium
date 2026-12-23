import { useTranslations } from "next-intl";
import AccommodationData from "@/data/AccommodationData";

const Rooms = () => {
  const tGeneral = useTranslations("General");
  const { tourists, standards } = AccommodationData();

  return (
    <div className="p-6 w-full">
      <h3 className="text-center text-black dark:text-white text-xl font-bold leading-loose">
        {tGeneral("tourist")}
      </h3>
      <div className="w-full grid grid-cols-2 grid-rows-2 gap-2.5 mt-2">
        {tourists.map((tourist, i) => (
          <div key={i} className="flex items-center gap-4">
            {tourist.icon}
            <div>
              <p className="text-base font-semibold">{tourist.label}</p>
              <p className="text-neutral-700 dark:text-neutral-300 text-sm">{tourist.title}</p>
            </div>
          </div>
        ))}
      </div>

      <hr className="bg-black/10 dark:bg-white/10 my-3" />

      <h3 className="text-center text-black dark:text-white text-xl font-bold leading-loose">
        Standard
      </h3>
      <div className="w-full grid grid-cols-2 grid-rows-2 gap-2.5 mt-2">
        {standards.map((standard, i) => (
          <div key={i} className="flex items-center gap-4">
            {standard.icon}
            <div>
              <p className="text-base font-semibold">{standard.label}</p>
              <p className="text-neutral-700 dark:text-neutral-300 text-sm">{standard.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Rooms;
