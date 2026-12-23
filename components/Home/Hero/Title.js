import { useTranslations } from "next-intl";

const Title = () => {
  const tHome = useTranslations("Home");

  const title = tHome("heroTitle").split(" ");
  const blueFont =
    "bg-title-gradient inline-block text-transparent bg-clip-text";

  return (
    <>
      <h1 className="lg:text-5xl text-center text-4xl lg:text-start font-bold text-balance mt-5 lg:mt-0">
        {title.map((word, index) => (
          <span
            key={index}
            className={
              word === "Trutnov" || word === "Trutnova" ? blueFont : ""
            }
          >
            {word}{" "}
          </span>
        ))}
      </h1>
      <p className="text-neutral-700 dark:text-neutral-300 text-base text-center lg:text-start lg:text-xl">
        {tHome("subtext")}
      </p>
    </>
  );
};

export default Title;
