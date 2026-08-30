"use client";

import {
  Shader,
  DotGrid,
  ChromaFlow,
  LinearGradient,
  CursorRipples,
  FilmGrain,
} from "shaders/react";

export default function Hero() {
  const Link = "https://www.google.com";

  return (
    <section className="flex min-h-[60svh] md:min-h-[90svh] items-center justify-center">
      <div className="absolute -z-10 inset-0 bg-white/40 md:h-[100svh]">
        <Shader className="absolute inset-0 block h-full w-full">
          <DotGrid
            id="trailDots"
            density={75}
            dotSize={{
              type: "map",
              source: "trailFlow",
              channel: "alpha",
              inputMax: 1,
              inputMin: 0,
              outputMax: 1,
              outputMin: 0,
            }}
            twinkle={0.9}
            visible={false}
          />

          <ChromaFlow
            id="trailFlow"
            intensity={1.4}
            radius={2.9}
            visible={false}
          />

          <LinearGradient
            colorA="#1e1e1f"
            colorB="#070708"
            colorSpace="hsl"
            end={{ x: 1, y: 0 }}
            start={{ x: 0, y: 1 }}
          />

          <LinearGradient
            colorA="#000000"
            colorB="#ffffff"
            colorSpace="hsl"
            end={{ x: 1, y: 0 }}
            maskSource="trailDots"
            start={{ x: 0, y: 1 }}
          />

          <CursorRipples />

          <FilmGrain strength={0.1} />
        </Shader>
      </div>

      <div className="mx-auto reletive flex max-w-[670px] flex-col gap-2 md:gap-4 bg-white/10 backdrop-blur-2xl p-4 md:p-12">
        <p className="mt-2 text-md font-display text-white md:text-3xl">
          I am
        </p>

        <h1 className="text-4xl text-white md:text-6xl">
          Sr. Product Designer
        </h1>

        <p className="mt-2 md:text-md text-sm text-white uppercase md:tracking-[6px] tracking-widest">
          With 7+ Years of experience
        </p>
      </div>
    </section>
  );
}