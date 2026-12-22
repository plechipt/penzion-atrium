import Surroundings from "@/components/Surroundings/Surroundings";
import { pageMetadata } from "@/utils/pageMetadata";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "surroundings", "/surroundings");

const Page = () => {
  return (
    <main>
      <Surroundings />
    </main>
  );
};
export default Page;
