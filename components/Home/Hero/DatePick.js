import { Link } from "@/navigation";
import { useTranslations } from "next-intl";

import { Button } from "@/components/UI/button";
import { BookNowIcon } from "@/public/vectors/getIcons";
import CheckInAndOut from "@/components/Other/CheckInAndOut";

const DatePick = () => {
  const tHome = useTranslations("Home");

  {
    /*
  <CheckInAndOut
  translation={{
    checkInTitle: tHome("checkInTitle"),
    checkInPlaceholder: tHome("checkInPlaceholder"),
    checkOutTitle: tHome("checkOutTitle"),
    checkOutPlaceholder: tHome("checkOutPlaceholder"),
  }}
  />
*/
  }

  return (
    <div>
      <Link href="/contact" className="block lg:w-fit">
        <Button className="w-full lg:w-auto h-12 bg-primary-gradient text-base px-8 gap-2.5 flex items-center justify-center font-bold">
          <BookNowIcon className="w-4 h-4" />
          {tHome("bookNow")}
        </Button>
      </Link>
    </div>
  );
};

export default DatePick;
