"use client"
import Index from "./Index/page";
import Projects from "./Projects/page";
import Skills from "./Skills/page";
import Contact from "./Contact/page";
import About from "@/app/About/page";
import Education from "./Education/page";
import AOS from "aos";
import "aos/dist/aos.css"
import { useEffect } from "react";


export default function Home() {
  useEffect(() => {AOS.init({
    easing: "ease-out-back",
    delay: 100,
    offset: 160,
    duration: 1500,
    anchorPlacement: "bottom-bottom",
    mirror: true,
  });
  AOS.refresh();
},[])
  return (
    <main>
      <Index />
      <Projects />
      <Skills />
      <Contact />
      <About />
      <Education />
    </main>
  );
}
