"use client";
import { themeScript } from "@/utils/theme";

// The browser runs the script from the server's HTML. The type changes on the
// client because React warns about scripts it renders there.
const ThemeScript = () => (
  <script
    type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
    suppressHydrationWarning
    dangerouslySetInnerHTML={{ __html: themeScript }}
  />
);

export default ThemeScript;
