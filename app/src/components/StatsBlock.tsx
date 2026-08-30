"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useEffect} from "react";
import { FilmGrain, Shader } from "shaders/react";

export default function Stats() {
  const sectionRef = useRef(null);

  const statsItem = [
    { label: "Projects", number: "500+" },
    { label: "Client Retentation", number: "98.4%" },
    { label: "Industries", number: "10+" },
    { label: "Countries", number: "30+" },
  ];

  const handleScrollAnimation = (element: HTMLElement | null) => {
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target.querySelectorAll(".stats-card"), {
              opacity: 1,
              filter: "blur(0px)",
              duration: 1,
              ease: "power3.out",
              stagger: 0.15,
            });

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  };

  useEffect(() => {
    const cleanup = handleScrollAnimation(sectionRef.current);

    return cleanup;
  }, []);

  return (
    <section
      ref={sectionRef}
      className="md:max-w-[1920px] mx-auto"
    >
      <div className="md:flex md:flex-row grid grid-cols-4 gap-2 p-4 md:p-8">
        {statsItem.map((statsItem, index) => (
          <div
            key={index}
            className="stats-card flex flex-col backdrop-blur-[12px] col-span-2 gap-4 bg-white/10 p-5 md:p8 w-full md:gap-12"
            style={{
              opacity: 0,
              filter: "blur(12px)",
            }}
          >
            <span className="font-display md:text-5xl text-2xl">
              {statsItem.number}
            </span>

            <span className="uppercase tracking-widest text-[12px]">
              {statsItem.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}