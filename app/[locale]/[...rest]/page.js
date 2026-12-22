import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

// Any unknown address inside a language shows app/[locale]/not-found.js
export default function Page({ params }) {
  setRequestLocale(use(params).locale);

  notFound();
}
