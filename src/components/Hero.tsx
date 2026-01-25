"use client";
import Image from "next/image";
import { Button } from "../components/ui/button";
import { useState } from "react";

export default function Hero() {
  const [clicked, setClicked] = useState(false);
  return (
    <section className='relative overflow-hidden'>
      <div className='container mx-auto px-6 py-20'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
          {/* LEFT: Text Content */}
          <div className='space-y-6'>
            <h1 className='text-4xl md:text-5xl font-bold tracking-tight'>
              Hi, I’m <span className='text-primary'>Varsha Kakumanu</span>{" "}
              <span onClick={() => setClicked(true)}>👋</span>
            </h1>

            <p className='text-lg text-muted-foreground leading-relaxed'>
              Stay connected and explore my journey — from professional skill
              sets to cultural activities. I’ll be sharing my learnings,
              experiences, and growth right here.
            </p>
            <div>hi</div>
            <div>
              <span
                className='inline-block font-bold text-2xl animate-rocket cursor-pointer'
                onClick={() => setClicked(true)}>
                Coming Soon 🚀
              </span>

              <style jsx>{`
                @keyframes rocket-fly {
                  0% {
                    transform: translateY(0) rotate(0deg);
                  }
                  25% {
                    transform: translateY(-10px) rotate(-5deg);
                  }
                  50% {
                    transform: translateY(-20px) rotate(5deg);
                  }
                  75% {
                    transform: translateY(-10px) rotate(-5deg);
                  }
                  100% {
                    transform: translateY(0) rotate(0deg);
                  }
                }
                .animate-rocket {
                  animation: rocket-fly 1s ease-in-out infinite;
                }
              `}</style>
            </div>
          </div>

          {/* RIGHT: Avatar Image */}
          <div className='relative flex justify-center'>
            <div className='relative h-80 w-80 md:h-[420px] md:w-[420px]   from-primary/20 to-muted p-2'>
              <div className='relative h-full w-full overflow-hidden bg-background'>
                <Image
                  src='/assets/hivarsha.png'
                  alt='Varsha Kakumanu'
                  fill
                  className='object-cover'
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
