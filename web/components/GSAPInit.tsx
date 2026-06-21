"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins once at the top of the client tree
export default function GSAPInit() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);
  return null;
}
