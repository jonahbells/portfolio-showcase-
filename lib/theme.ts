export type Theme = "light" | "dark";
export type ThemePreference = Theme | "system";
export const themeStorageKey = "portfolio-theme";

// Runs before the first paint so a saved preference never flashes the other theme.
export const themeInitializationScript = `(() => {
  let saved;
  try { saved = localStorage.getItem("portfolio-theme"); } catch {}
  const preference = saved === "light" || saved === "dark" ? saved : "system";
  const theme = preference === "system"
    ? matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    : preference;
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.themePreference = preference;
})();`;
