"use client";

import { useEffect, useState } from "react";

type DeviceType = "mobile" | "tablet" | "desktop";

export function useDeviceType() {
  const [deviceType, setDeviceType] = useState<DeviceType>("desktop");

  useEffect(() => {
    // Avoid running during SSR
    if (typeof window === "undefined") return;

    const handleResize = () => {
      if (window.matchMedia("(max-width: 450px)").matches) {
        setDeviceType("mobile");
      } else if (window.matchMedia("(max-width: 768px)").matches) {
        setDeviceType("tablet");
      } else {
        setDeviceType("desktop");
      }
    };

    // Run once on mount
    handleResize();

    // Update on resize
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return deviceType;
}
