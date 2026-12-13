"use client";
import React from 'react'
import Image from 'next/image'

const Hero = () => {
  return (
     <section className="relative flex h-[55vh] min-h-dvh max-h-[680px] items-center justify-center overflow-hidden px-5 text-center">
        <Image
          alt=""
          className="object-cover object-center"
          fill
          preload
          sizes="100vw"
          src="/images/hero-1.jpg"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#1A1A1A]/45"
        />
        <div className="relative">
          <h1 className="font-mono text-4xl font-medium sm:text-6xl">
            Explore the Himalaya
          </h1>
          <p className="mt-3 text-sm text-white/85 sm:text-base">
            Trekking and expeditions across Nepal
          </p>
        </div>
      </section>
  )
}

export default Hero