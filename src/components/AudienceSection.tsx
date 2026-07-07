"use client";

import Image from "next/image";
import { images } from "@/lib/images";
import { useInView } from "@/hooks/useInView";

export default function AudienceSection() {
  const { ref, isVisible } = useInView(0.15);

  return (
    <section
      id="para-quem"
      ref={ref as React.RefObject<HTMLElement>}
      className={`relative overflow-hidden bg-green-vivo-300 py-10 md:py-12 ${isVisible ? "visible" : ""} reveal`}
    >
      <div
        className="pointer-events-none absolute right-0 top-1/2 h-full w-1/2 -translate-y-1/2 opacity-30"
        aria-hidden="true"
      >
        <Image
          src={images.audienceTexture}
          alt=""
          fill
          className="object-cover"
          sizes="50vw"
        />
      </div>

      <div className="section-container relative flex flex-col gap-8 md:gap-12">
        <h2 className="max-w-[1280px] font-slab text-[clamp(1.5rem,3vw,2.5rem)] font-bold uppercase leading-tight tracking-[-0.8px] text-white">
          Feito para quem não quer uma viagem comum
        </h2>

        <div className="grid gap-4 lg:grid-cols-3 lg:gap-[35px]">
          <div className="group relative aspect-[3/5] min-h-[280px] overflow-hidden rounded-2xl border-2 border-paper sm:aspect-[403/695] lg:min-h-0 lg:h-auto">
            <Image
              src={images.audienceLeft}
              alt="Homem sorrindo em viagem pelo Rio"
              fill
              className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 33vw"
            />
          </div>

          <div className="flex flex-col gap-4">
            <article className="flex flex-1 flex-col gap-4 rounded-2xl border-2 border-paper bg-cyan-light px-[22px] py-[22px] shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-slab text-xl font-bold leading-[1.12] tracking-[-0.2px] text-night-300">
                O Viajante inteligente que valoriza a segurança
              </h3>
              <p className="font-satoshi text-base leading-[1.48] text-text-body">{`Você quer explorar livremente  mas com o conhecimento de um local sobre quais bairros te recebem bem e quais evitar depois das 22h.`}</p>
            </article>

            <article className="group relative flex min-h-[180px] flex-1 flex-col justify-end overflow-hidden rounded-2xl border-2 border-paper px-[22px] py-[22px] shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:min-h-[221px]">
              <Image
                src={images.audienceCardExplorer}
                alt="Explorador além de Copacabana"
                fill
                className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <h3 className="relative font-slab text-2xl font-bold leading-[1.12] tracking-[-0.24px] text-white">
                O Explorador além de Copacabana
              </h3>
            </article>

            <article className="flex flex-1 flex-col gap-4 rounded-2xl border-2 border-paper bg-cyan-light px-[22px] py-[22px] shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <h3 className="font-slab text-xl font-bold leading-[1.12] tracking-[-0.2px] text-night-300">
                O Casal em busca de algo inesquecível
              </h3>
              <p className="font-satoshi text-base leading-[1.48] text-text-body">
                Aniversário, bucket list ou por que não, vocês querem o tipo de
                memória que define um relacionamento. E é exatamente isso que a
                gente cria.
              </p>
            </article>
          </div>

          <div className="flex flex-col gap-4">
            <div className="group relative aspect-[4/5] min-h-[220px] overflow-hidden rounded-2xl border-2 border-paper sm:min-h-[280px] lg:aspect-auto lg:h-[494px]">
              <Image
                src={images.audienceRight}
                alt="Pessoa com camiseta Brasil segurando drink"
                fill
                className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.02]"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <article className="flex flex-col justify-center rounded-2xl border-2 border-paper bg-green-vivo-100 px-[22px] py-[22px] shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg lg:min-h-[178px]">
              <p className="font-satoshi text-lg font-medium leading-[1.48] text-text-body">
                Você já conhece os cartões-postais. Aqui estão as festas no
                rooftop, as trilhas escondidas e a praia onde tudo é permitido.
              </p>
            </article>
          </div>
        </div>

        <div className="flex justify-center py-2">
          <a
            href="#experiencias"
            className="inline-flex w-full max-w-[520px] items-center justify-center rounded-full bg-yellow-brand px-8 py-[17px] font-satoshi text-base font-bold text-black shadow-btn transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-vivo-300"
          >
            Explorar experiências
          </a>
        </div>
      </div>
    </section>
  );
}
