import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import Surroundings from "@/components/Surroundings/Surroundings";
import { pageMetadata } from "@/utils/pageMetadata";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "surroundings", "/surroundings");

const Page = ({ params }) => {
  setRequestLocale(use(params).locale);

  return (
    <main>
      <Surroundings />
    </main>
  );
};
export default Page;
