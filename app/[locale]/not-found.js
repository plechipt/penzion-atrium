import { useTranslations } from "next-intl";
import { Link } from "@/navigation";
import { Button } from "@/components/UI/button";

export default function NotFound() {
  const tNotFound = useTranslations("NotFound");

  return (
    <main className="container py-16 lg:py-24 text-center">
      <h1 className="md:text-5xl text-4xl font-bold mb-6">
        {tNotFound("title")}
      </h1>
      <p className="text-neutral-700 dark:text-neutral-300 text-base mb-8">{tNotFound("text")}</p>
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        <Button
          asChild
          className="bg-primary-gradient text-base h-12 px-6 font-bold"
        >
          <Link href="/">{tNotFound("home")}</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="text-base h-12 px-6 font-bold text-indigo-900 border-indigo-900"
        >
          <Link href="/contact">{tNotFound("contact")}</Link>
        </Button>
      </div>
    </main>
  );
}
