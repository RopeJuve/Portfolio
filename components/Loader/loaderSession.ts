// The intro Loader plays once per browser-tab session. sessionStorage can
// throw (private mode, blocked storage), in which case the Loader just plays.
export const LOADER_SEEN_KEY = "loader-seen";
export const LOADER_SEEN_CLASS = "loader-seen";

// Runs inline before the overlay is parsed, so a returning visitor never
// sees a flash of it before React hydrates.
export const LOADER_SEEN_SCRIPT = `try{if(sessionStorage.getItem("${LOADER_SEEN_KEY}"))document.documentElement.classList.add("${LOADER_SEEN_CLASS}")}catch(e){}`;

export const hasSeenLoader = () => {
  try {
    return window.sessionStorage.getItem(LOADER_SEEN_KEY) !== null;
  } catch {
    return false;
  }
};

export const markLoaderSeen = () => {
  try {
    window.sessionStorage.setItem(LOADER_SEEN_KEY, "1");
  } catch {
    // storage unavailable: the Loader will simply play again next load
  }
};
