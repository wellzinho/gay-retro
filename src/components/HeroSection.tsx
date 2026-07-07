"use client";

import Image from "next/image";
import { images } from "@/lib/images";
import { useInView } from "@/hooks/useInView";

export default function HeroSection() {
  const { ref, isVisible } = useInView(0.2);

  return (
    <section id="hero" className="relative w-full overflow-hidden">
      <div className="relative min-h-[420px] sm:min-h-[520px] lg:min-h-[680px] xl:h-[806px]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-center"
          aria-label="Casal gay na praia do Rio de Janeiro"
        >
          <source src="/video/Casal_gay_na_praia_202607071518.mp4" type="video/mp4" />
        </video>

        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[rgba(2,12,12,0.92)] via-[rgba(2,12,12,0.45)] to-transparent lg:max-w-[60%]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 hidden h-[60%] w-[60%] max-w-[864px] opacity-40 lg:block"
          aria-hidden="true"
        >
          <Image
            src={images.padraoCopacabana}
            alt=""
            fill
            className="object-cover object-left-bottom"
          />
        </div>

        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`section-container relative z-10 flex min-h-[420px] items-center py-10 sm:min-h-[520px] sm:py-12 lg:min-h-[680px] xl:min-h-[806px] ${
            isVisible ? "visible" : ""
          } reveal`}
        >
          <div className="relative w-full max-w-[604px] rounded-[24px] border border-white/25 bg-white/50 p-5 backdrop-blur-[9px] shadow-hero sm:rounded-[32px] sm:p-8 md:p-[41px]">
            <p className="font-satoshi text-xs font-bold uppercase tracking-[1.4px] text-[#423100] sm:text-sm">
              O GUIA GAY INSIDER DO RIO
            </p>

            <h1 className="mt-3 font-slab text-[clamp(1.75rem,4.5vw,3.75rem)] font-extrabold leading-[1.05] text-night-300 sm:mt-4">
              O Rio como você nunca viu
            </h1>

            <p className="mt-2 pt-1 font-manrope text-base leading-[1.5] text-night-300 sm:pt-2 sm:text-lg md:text-xl">
              Festas underground, praias secretas e locais onde você pode ser
              você mesmo, com segurança e sem armadilhas turísticas. Apenas o
              verdadeiro Rio
            </p>

            <div className="mt-5 flex flex-col gap-5 pt-4 sm:mt-6 sm:gap-6 sm:pt-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <a
                  href="#experiencias"
                  className="inline-flex items-center justify-center rounded-full bg-green-vivo-300 px-6 py-3.5 font-satoshi text-sm font-bold text-white shadow-btn transition-all duration-300 hover:-translate-y-0.5 hover:bg-green-vivo-500 sm:px-8 sm:py-[17px] sm:text-base"
                >
                  Explorar Experiencias
                </a>
                <a
                  href="#hero"
                  className="inline-flex items-center justify-center rounded-full border border-night-300 px-6 py-3.5 font-satoshi text-sm font-bold text-night-300 transition-all duration-300 hover:bg-night-300/5 sm:px-8 sm:py-[17px] sm:text-base"
                >
                  Baixar Guia Gratis
                </a>
              </div>

              <p className="font-manrope text-sm font-medium leading-[1.4] text-night-300 sm:text-base md:text-lg">
                Confiado por mais de 5.000 viajantes gays por mes, de mais de
                40 paises —{" "}
                <span className="text-yellow-star" aria-label="5 estrelas">
                  ★★★★★
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
