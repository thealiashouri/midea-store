"use client";

import { useEffect } from "react";
import { useStore } from "@/context/StoreContext";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import HoursAndContact from "@/components/HoursAndContact";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  const { dir, ready, lang } = useStore();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white" dir={dir}>
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Products />
        <HoursAndContact />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
