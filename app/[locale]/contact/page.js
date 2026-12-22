import ContactUs from "@/components/Contact/ContactUs";
import { pageMetadata } from "@/utils/pageMetadata";

export const generateMetadata = ({ params }) =>
  pageMetadata(params, "contact", "/contact");

export default function Page() {
  return (
    <main className="lg:container">
      <ContactUs />
    </main>
  );
}
