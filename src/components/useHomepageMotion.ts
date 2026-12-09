"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useHomepageMotion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".vlead p, .vhero .vname-line, .vhero-action .vbadge", {
        y: 36,
        scale: 0.93,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });
      // Animate the parent separately from the entrance elements.
      gsap.to(".vhero > .vlead, .vhero > h1, .vhero > .vhero-action", {
        y: 145,
        scale: 1.16,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".vhero",
          start: "top top",
          end: "bottom 12%",
          scrub: 0.45,
        },
      });
      gsap.from(".vbio span", {
        opacity: 0.45,
        stagger: 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: ".vbio",
          start: "top 86%",
          end: "bottom 36%",
          scrub: 0.35,
        },
      });
      for (const selector of [".vrow"]) {
        ScrollTrigger.batch(selector, {
          start: "top 92%",
          once: true,
          onEnter: (elements) => {
            gsap.from(elements, {
              y: 24,
              opacity: 0.45,
              duration: 0.66,
              stagger: 0.07,
              ease: "power3.out",
            });
          },
        });
      }
      const services = gsap.timeline({
        scrollTrigger: {
          trigger: ".vservices-title",
          start: "top 87%",
          end: "top 42%",
          scrub: 0.35,
        },
      });
      services.from(".vservices-title", {
        y: 24,
        opacity: 0.45,
        ease: "power2.out",
      }).from(".vservice-content", {
        y: 38,
        opacity: 0.45,
        stagger: 0.15,
        ease: "power2.out",
      }, "<0.1");

      gsap.fromTo(".vcontact-panel", {
        scale: 0.75,
        borderRadius: 60,
      }, {
        scale: 1,
        borderRadius: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#contact",
          start: "top 92%",
          end: "top 15%",
          scrub: 0.4,
        },
      });
    });
    return () => media.revert();
  }, []);
}






