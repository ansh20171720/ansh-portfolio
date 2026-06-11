import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import CustomCursor from "@/components/CustomCursor";
import LenisProvider from "@/components/LenisProvider";
import AppInitializer from "@/components/AppInitializer";

import Hero from "@/sections/Hero";

export default function Home() {
  return (
    <>
      <Loader />

      <LenisProvider />

      <AppInitializer />

      <CustomCursor />

      <Navbar />

      <main>
        <Hero />
      </main>
    </>
  );
}