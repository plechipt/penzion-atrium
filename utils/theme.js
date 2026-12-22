// "light" or "dark" once the visitor picks one, otherwise the system decides
const storageKey = "theme";
const systemQuery = "(prefers-color-scheme: dark)";

// Runs in <head> before the first paint, so dark pages never flash white
export const themeScript = `(function(){var t=null;try{t=localStorage.getItem("${storageKey}")}catch(e){}var d=t?t==="dark":matchMedia("${systemQuery}").matches;document.documentElement.classList.toggle("dark",d)})()`;

const getSavedTheme = () => {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
};

export const applyTheme = () => {
  const saved = getSavedTheme();
  const isDark = saved
    ? saved === "dark"
    : window.matchMedia(systemQuery).matches;
  document.documentElement.classList.toggle("dark", isDark);
};

export const toggleTheme = () => {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem(storageKey, isDark ? "dark" : "light");
  } catch {
    // Storage is blocked, the choice lasts until the page is reloaded
  }
};

// Calls back when the system theme changes, returns a cleanup function
export const onSystemThemeChange = (callback) => {
  const query = window.matchMedia(systemQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};
