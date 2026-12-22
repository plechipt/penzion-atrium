import Hero from "@/components/Home/Hero/Hero";
import ImageGrid from "@/components/Home/ImageGrid";
import Amenities from "@/components/Home/Amenities";
import { pageMetadata } from "@/utils/pageMetadata";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "home", "/");

export default function Home() {
  return (
    <main>
      <Hero />
      <ImageGrid />
      <Amenities />
    </main>
  );
}
