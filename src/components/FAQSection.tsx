"use client";

import Image from "next/image";
import { useState } from "react";
import { faqItems } from "@/lib/faq-data";
import { images } from "@/lib/images";
import { useInView } from "@/hooks/useInView";

export default function FAQSection() {
  const { ref, isVisible } = useInView(0.1);
  const [openId, setOpenId] = useState(faqItems[0].id);

  return (
    <section
      id="faq"
      ref={ref as React.RefObject<HTMLElement>}
      className={`overflow-hidden bg-faq-bg ${isVisible ? "visible" : ""} reveal`}
    >
      <div className="relative mx-auto min-h-0 w-full max-w-[1440px] lg:min-h-[1258px]">
        <div className="relative z-10 w-full max-w-[833px] px-[var(--page-padding)] py-12 md:py-16 lg:py-20 xl:pl-20">
          <div className="flex flex-col gap-10 lg:gap-[72px]">
            <h2 className="section-title max-w-[833px]">
              Antes de vir, voce provavelmente quer saber...
            </h2>

            <div className="flex max-w-[616px] flex-col gap-4 sm:gap-6">
              {faqItems.map((item) => {
                const isOpen = openId === item.id;

                return (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-2xl border border-green-vivo-300/10 bg-white shadow-[0px_6px_18px_0px_rgba(0,31,0,0.06)]"
                  >
                    <button
                      type="button"
                      id={`faq-button-${item.id}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(item.id)}
                      className="flex w-full items-start gap-3.5 px-4 py-4 text-left sm:px-[22px] sm:py-5"
                    >
                      <span className="flex-1 font-manrope text-base font-bold leading-snug text-night-300 sm:text-lg md:text-[22px]">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full font-manrope text-xl font-extrabold transition-colors duration-300 ${
                          isOpen
                            ? "bg-green-vivo-300 text-white"
                            : "bg-green-vivo-100 text-green-vivo-300"
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>

                    <div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-button-${item.id}`}
                      className={`grid transition-all duration-300 ease-smooth ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-4 pb-4 font-manrope text-sm leading-[1.5] text-text-body sm:px-[22px] sm:pb-5 sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-[var(--page-padding)] lg:hidden">
          <div className="relative mx-auto mt-8 aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-[24px] sm:rounded-[40px]">
            <Image
              src={images.faqImage}
              alt="Homem de camisa branca de linho"
              fill
              className="object-cover object-top"
              sizes="90vw"
            />
          </div>
        </div>

        <div className="pointer-events-none absolute left-[52.5%] top-[289px] hidden h-[860px] w-[1290px] max-w-none overflow-hidden rounded-[40px] lg:block">
          <Image
            src={images.faqImage}
            alt="Homem de camisa branca de linho"
            fill
            className="object-cover"
            sizes="1290px"
          />
        </div>
      </div>
    </section>
  );
}
