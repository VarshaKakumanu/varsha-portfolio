"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { heroContent, heroCTA } from "@/lib/content/hero";

/**
 * Hero Section Component
 * Displays welcome message and profile image
 * Uses content from lib/content/hero.ts for easy updates
 */
export default function HeroSection() {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleEmojiClick = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  return (
    <section className='relative overflow-hidden'>
      <div className='container mx-auto px-6 py-20'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
          {/* LEFT: Text Content */}
          <div className='space-y-6'>
            <h1 className='text-4xl md:text-5xl font-bold tracking-tight'>
              {heroContent.title}{" "}
              <span
                className={`inline-block cursor-pointer transition-transform ${
                  isAnimating ? "animate-rocket" : ""
                }`}
                onClick={handleEmojiClick}
                role='button'
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    handleEmojiClick();
                  }
                }}>
                👋
              </span>
            </h1>

            <h2 className='text-2xl md:text-3xl font-semibold text-primary'>
              {heroContent.subtitle}
            </h2>

            <p className='text-lg text-muted-foreground leading-relaxed max-w-lg'>
              {heroContent.description}
            </p>

            <div className='pt-4'>
              <span className='inline-block font-bold text-2xl cursor-pointer hover:opacity-80 transition-opacity'>
                {heroCTA}
              </span>
            </div>

            <div className='flex gap-4 pt-6'>
              <Button variant='default'>Explore My Work</Button>
              <Button variant='outline'>Get In Touch</Button>
            </div>
          </div>

          {/* RIGHT: Avatar Image */}
          <div className='relative flex justify-center'>
            <div className='relative h-80 w-80 md:h-[420px] md:w-[420px] p-2'>
              <div className='relative h-full w-full overflow-hidden bg-background '>
                <Image
                  src='/assets/hivarsha.png'
                  alt='Varsha Kakumanu'
                  fill
                  className='object-cover'
                  priority
                  sizes='(max-width: 768px) 320px, 420px'
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animation styles */}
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
          animation: rocket-fly 1s ease-in-out;
        }
      `}</style>
    </section>
  );
}
