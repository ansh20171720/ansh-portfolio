"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/appStore";

export function useSectionObserver() {
  const setActiveSection =
    useAppStore(
      (state) => state.setActiveSection
    );

  useEffect(() => {
    const sections =
      document.querySelectorAll("section");

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(
                entry.target.id
              );
            }
          });
        },
        {
          threshold: 0.5,
        }
      );

    sections.forEach((section) =>
      observer.observe(section)
    );

    return () =>
      observer.disconnect();
  }, [setActiveSection]);
}