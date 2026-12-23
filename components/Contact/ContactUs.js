import { useTranslations } from "next-intl";

import Details from "./Details";
import LeftSide from "./LeftSide";
import RightSide from "./RightSide";
import GoogleMaps from "./GoogleMaps";
import ContactActions from "./ContactActions";

const ContactUs = () => {
  const tContact = useTranslations("Contact");

  return (
    <div className="mt-10">
      <h1 className="md:text-5xl text-4xl font-bold mb-8 lg:mb-10 text-center">
        {tContact("title")}
      </h1>

      <ContactActions />

      <div className="flex flex-col-reverse gap-8 lg:flex-row justify-center mb-20 items-stretch">
        {/* Left side with Google Map */}
        <div className="flex-1 lg:h-auto w-full lg:w-4/5">
          <GoogleMaps className="h-50" />
          <Details />
        </div>
        {/* Right side with contact form */}
        <div className="hidden lg:flex flex-1 items-center lg:pl-8">
          {/*
          <NextIntlClientProvider>
            <MotionDiv
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.75,
                ease: "easeInOut",
              }}
            >
              <Form />
            </MotionDiv>
          </NextIntlClientProvider>
          */}
          <div className="space-y-8">
            <LeftSide />
            <RightSide />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
