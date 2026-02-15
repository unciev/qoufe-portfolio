import { useEffect } from "react";

export const useComeBackTitle = () => {
  useEffect(() => {
    const defaultTitle = document.title;
    const hiddenTitle = "Come back please...";

    const handleVisibility = () => {
      if (document.hidden) return (document.title = hiddenTitle);
      return (document.title = defaultTitle);
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      document.title = defaultTitle;
    };
  });
};
