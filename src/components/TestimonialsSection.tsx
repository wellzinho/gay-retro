"use client";

import Image from "next/image";
import { useState } from "react";
import ImageMosaic from "@/components/ImageMosaic";
import { images } from "@/lib/images";
import { testimonials } from "@/lib/testimonials-data";
import { useInView } from "@/hooks/useInView";

export default function TestimonialsSection() {
  const { ref, isVisible } = useInView(0.15);
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = testimonials[activeIndex];

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className={`overflow-hidden bg-white py-12 md:py-16 lg:py-20 ${isVisible ? "visible" : ""} reveal`}
    >
      <div className="section-container">
        <div className="mb-8 md:mb-10 lg:mb-12">
          <p className="section-eyebrow">Quem viajou recomenda</p>
          <h2 className="section-title mt-4 uppercase lg:mt-6">
            O QUE DIZEM SOBRE NÓS
          </h2>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,465px)_minmax(0,680px)] lg:justify-between lg:gap-10 xl:gap-16">
          <div className="order-2 lg:order-1">
            <article
              key={testimonial.id}
              className="rounded-[24px] border border-white/10 bg-white p-5 shadow-quote transition-opacity duration-300 sm:p-7"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={images.testimonialAvatar}
                  alt=""
                  width={58}
                  height={58}
                  className="shrink-0 rounded-full"
                />
                <p className="font-manrope text-xs leading-snug text-text-body sm:text-sm">
                  {testimonial.author}
                </p>
              </div>
              <p className="mt-4 font-manrope text-base font-extrabold tracking-[2px] text-yellow-brand sm:mt-5 sm:text-lg">
                ★★★★★
              </p>
              <blockquote className="mt-3 font-manrope text-base font-bold leading-normal text-night-300 sm:mt-4 sm:text-lg lg:text-xl">
                {testimonial.quote}
              </blockquote>
            </article>

            <div className="mt-4 flex items-center">
              <button
                type="button"
                aria-label="Depoimento anterior"
                className="transition-opacity duration-200 hover:opacity-80"
                onClick={() =>
                  setActiveIndex(
                    (i) => (i - 1 + testimonials.length) % testimonials.length,
                  )
                }
              >
                <Image src={images.playBtn} alt="" width={46} height={46} />
              </button>
              <Image
                src={images.scrollDots}
                alt=""
                width={133}
                height={16}
              />
            </div>
          </div>

          <div className="order-1 w-full lg:order-2 lg:max-w-[680px] lg:justify-self-end">
            <ImageMosaic className="mx-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
