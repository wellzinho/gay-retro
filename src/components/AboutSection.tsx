"use client";

import Image from "next/image";
import { images } from "@/lib/images";
import { useInView } from "@/hooks/useInView";

export default function AboutSection() {
  const { ref, isVisible } = useInView(0.15);

  return (
    <section
      id="quem-somos"
      ref={ref as React.RefObject<HTMLElement>}
      className={`bg-green-vivo-100 py-14 md:py-16 ${isVisible ? "visible" : ""} reveal`}
    >
      <div className="section-container flex flex-col gap-12">
        <div>
          <p className="section-eyebrow">Por trás do guia</p>
          <h2 className="section-title mt-4 lg:mt-6">
            O Rio que a gente te mostra, a gente vive
          </h2>
        </div>

        <div className="relative grid gap-6 lg:grid-cols-[minmax(0,694px)_minmax(0,634px)] lg:items-center lg:gap-0">
          <div className="relative w-full lg:z-0">
            <div className="relative overflow-hidden rounded-[24px] shadow-[0px_14px_32px_0px_rgba(0,31,0,0.18)]">
              <div className="relative aspect-[694/531] w-full">
                <Image
                  src={images.founder}
                  alt="Fundador do Rio Gay Guide"
                  fill
                  className="rounded-[28px] object-cover"
                  sizes="(max-width: 1024px) 100vw, 694px"
                />
                <div className="absolute inset-0 rounded-[28px] bg-gradient-to-b from-transparent to-[rgba(0,20,0,0.75)]" />
              </div>
              <span className="absolute bottom-6 left-6 rounded-full bg-yellow-brand px-3 py-[7px] font-manrope text-base font-extrabold tracking-[0.96px] text-[#04200a]">
                O FUNDADOR
              </span>
            </div>
          </div>

          <blockquote
            className={`relative z-10 w-full rounded-[24px] border border-white/10 bg-quote-bg p-5 shadow-[0px_16px_36px_0px_rgba(0,20,0,0.35)] sm:p-7 lg:-ml-[178px] lg:self-center ${isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"} transition-all duration-500`}
          >
            <p className="font-fraunces text-[clamp(2.5rem,6vw,4.5rem)] font-black leading-none text-yellow-brand">
              “
            </p>
            <p className="mt-2 font-fraunces text-xl font-semibold leading-[1.3] text-[#fffff0] md:text-[22px]">{`"O Rio ja tem muitos guias. Faltava um feito por quem realmente vive essa cidade, e pode ser completamente honesto sobre ela."`}</p>
            <footer className="mt-4 font-manrope text-base font-medium text-night-100">
              — [Nome do fundador], criador do Rio Gay Guide
            </footer>
          </blockquote>
        </div>

        <div className="grid gap-12 lg:grid-cols-[718px_1fr] lg:items-center lg:gap-12">
          <div className="space-y-4 font-manrope text-base leading-normal text-text-body">
            <p>
              [Nome], carioca de [bairro], gay assumido ha [X] anos. Cresceu
              frequentando os circuitos que hoje ensina os estrangeiros a
              navegar — de Ipanema as festas underground de Santa Teresa.
            </p>
            <p>
              Depois de ver dezenas de amigos internacionais chegando ao Rio sem
              saber onde ir — ou pior, indo aos lugares errados — [Nome]
              decidiu que alguem precisava fazer esse guia. Nao um site de
              turismo generico. Um guia de quem vive, ama e conhece o Rio de
              dentro.
            </p>
            <p>
              Hoje somos [X] pessoas: guias, planejadores e especialistas
              locais. Todos gays, todos cariocas, todos apaixonados pelo Rio.
              Cada recomendacao que fazemos e um lugar onde nos mesmos vamos.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <article className="w-full max-w-[251px] rounded-[18px] bg-white p-3 shadow-[0px_8px_20px_0px_rgba(0,31,0,0.08)] transition-all duration-300 hover:-translate-y-1">
              <div className="relative h-[189px] w-full overflow-hidden rounded-xl">
                <Image
                  src={images.teamAna}
                  alt="Ana, especialista em vida noturna"
                  fill
                  className="object-cover"
                  sizes="227px"
                />
              </div>
              <h3 className="mt-2.5 font-slab text-lg font-bold text-night-300">
                Ana
              </h3>
              <p className="font-manrope text-base text-green-vivo-300">
                Especialista em vida noturna
              </p>
            </article>

            <article className="w-full max-w-[251px] rounded-[18px] bg-white p-3 shadow-[0px_8px_20px_0px_rgba(0,31,0,0.08)] transition-all duration-300 hover:-translate-y-1">
              <div className="relative h-[189px] w-full overflow-hidden rounded-xl">
                <Image
                  src={images.teamPedro}
                  alt="Pedro, guia de trilhas e ecoturismo"
                  fill
                  className="object-cover"
                  sizes="227px"
                />
              </div>
              <h3 className="mt-2.5 font-slab text-lg font-bold text-night-300">
                Pedro
              </h3>
              <p className="font-manrope text-base text-green-vivo-300">
                Guia de trilhas e ecoturismo
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
