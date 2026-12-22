import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import ContactUs from "@/components/Contact/ContactUs";
import { pageMetadata } from "@/utils/pageMetadata";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "contact", "/contact");

export default function Page({ params }) {
  setRequestLocale(use(params).locale);

  return (
    <main className="lg:container">
      <ContactUs />
    </main>
  );
}
