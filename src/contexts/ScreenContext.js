"use client";

import React, { createContext, useEffect, useState, useContext } from "react";

const ScreenContext = createContext();

export const ScreenProvider = (props) => {
  const [isDesktopScreen, setIsDesktopScreen] = useState("");
  const [screenSize, setScreenSize] = useState("");
  useEffect(() => {
    function handleResize() {
      const { innerWidth } = window;
      setScreenSize(innerWidth);

      if (innerWidth < 768) {
        setIsDesktopScreen(false);
      } else {
        setIsDesktopScreen(true);
      }
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <ScreenContext.Provider
      value={{
        isDesktopScreen,
        setIsDesktopScreen,
        screenSize,
      }}
      {...props}
    />
  );
};

export function useScreenContext() {
  return useContext(ScreenContext);
}
