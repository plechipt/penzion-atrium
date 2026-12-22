import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import Hero from "@/components/Home/Hero/Hero";
import ImageGrid from "@/components/Home/ImageGrid";
import Amenities from "@/components/Home/Amenities";
import StructuredData from "@/components/Home/StructuredData";
import { pageMetadata } from "@/utils/pageMetadata";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "home", "/");

export default function Home({ params }) {
  setRequestLocale(use(params).locale);

  return (
    <main>
      <StructuredData />
      <Hero />
      <ImageGrid />
      <Amenities />
    </main>
  );
}
