import React from "react";
import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <main className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-purple-700 mb-4">
            Testing Components
          </h1>
          <p className="text-lg text-gray-600">
            Isolating hydration error source
          </p>
        </div>
      </main>
    </>
  );
}
