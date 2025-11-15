"use client";
import React from "react";
import DarkVeil from "@/components/DarkVeil";
import { Header1 } from "@/components/Navbar";
import { Hero3 } from "@/components/Hero";

const Page = () => {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* DarkVeil fixed in the background */}
      <div className="fixed inset-0 z-0">
        <DarkVeil />
      </div>

      {/* Content scrolls above DarkVeil */}
      <div className="relative z-10">
        <Header1 />
        <Hero3 />
      </div>
    </div>
  );
};

export default Page;
