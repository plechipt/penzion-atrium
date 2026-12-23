// "light" or "dark" once the visitor picks one, light until then
const storageKey = "theme";

// Runs in <head> before the first paint, so dark pages never flash white
export const themeScript = `(function(){var t=null;try{t=localStorage.getItem("${storageKey}")}catch(e){}document.documentElement.classList.toggle("dark",t==="dark")})()`;

const getSavedTheme = () => {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
};

export const applyTheme = () => {
  document.documentElement.classList.toggle("dark", getSavedTheme() === "dark");
};

export const toggleTheme = () => {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem(storageKey, isDark ? "dark" : "light");
  } catch {
    // Storage is blocked, the choice lasts until the page is reloaded
  }
};
