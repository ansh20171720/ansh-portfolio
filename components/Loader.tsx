"use client";

import { useEffect } from "react";
import { useAppStore } from "@/store/appStore";

export default function Loader() {
  const { loading, setLoading } =
    useAppStore();

 useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 2500);

  return () => clearTimeout(timer);
}, [setLoading]);

  if (!loading) return null;

  return (
    <div
      className={`
fixed inset-0 bg-black
flex items-center justify-center
z-'9999'
`}
    >
      <div className="text-center">
        <h1
          className="
          text-5xl
          font-bold
          text-cyan-400
          "
        >
          AR
        </h1>

        <div
          className="
          mt-4
          h-1
          w-64
          bg-white/10
          rounded
          overflow-hidden
          "
        >
          <div
            className="
            h-full
            bg-cyan-400
            animate-pulse
            "
          />
        </div>
      </div>
    </div>
  );
}