export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "barcode.theme";

/** Runs before first paint (inlined in <head>) so a saved dark theme never flashes light. Light is the default. */
export const themeInitScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){}`;
