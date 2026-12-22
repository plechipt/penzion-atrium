import { notFound } from "next/navigation";

// Any unknown address inside a language shows app/[locale]/not-found.js
export default function Page() {
  notFound();
}
