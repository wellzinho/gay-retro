"use client";

import Image from "next/image";
import { useState } from "react";
import { images } from "@/lib/images";
import { useInView } from "@/hooks/useInView";

const tags = [
  "Funk Carioca",
  "Beach Vibes / Praia",
  "Night Out / Vida Noturna",
  "Pagode de Domingo",
  "Club Anthems",
];

const carouselItems = [
  { title: "Funk Carioca", image: images.playlistCover },
  { title: "Beach Vibes", image: images.playlistBeach },
  { title: "Love", image: images.playlistLove },
];

export default function PlaylistSection() {
  const { ref, isVisible } = useInView(0.1);
  const [playing, setPlaying] = useState(false);

  return (
    <section
      id="trilha-sonora"
      ref={ref as React.RefObject<HTMLElement>}
      className={`bg-yellow-brand py-12 md:py-16 lg:py-[88px] ${isVisible ? "visible" : ""} reveal`}
    >
      <div className="section-container grid gap-12 xl:grid-cols-2 xl:gap-12">
        <div className="flex flex-col justify-center gap-10">
          <h2 className="section-title uppercase text-green-vivo-300">
            A trilha sonora da sua viagem
          </h2>

          <div className="grid grid-cols-2 gap-8">
            <div className="relative aspect-[292/451] overflow-hidden rounded-2xl">
              <Image
                src={images.playlistLeft}
                alt="Pessoas na praia do Rio"
                fill
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                sizes="50vw"
              />
            </div>
            <div className="relative aspect-[292/451] overflow-hidden rounded-2xl">
              <Image
                src={images.playlistRight}
                alt="Momentos de viagem no Rio"
                fill
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                sizes="50vw"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-cream px-4 py-10">
            <h3 className="px-4 font-slab text-[26px] font-bold uppercase leading-[1.52] text-black md:text-[30px]">
              Além de música
            </h3>
            <p className="mt-4 px-4 font-manrope text-lg font-medium leading-[1.52] text-black md:text-[22px]">
              Nenhuma viagem ao Rio esta completa sem a trilha certa. A gente
              criou a playlist que toca nas festas, nas praias e nos pores do
              sol que voce esta prestes a viver. Aperta play antes mesmo de
              embarcar.
            </p>
            <a
              href="#experiencias"
              className="mx-4 mt-10 inline-flex h-[54px] w-[calc(100%-2rem)] items-center justify-center rounded-full bg-green-vivo-300 font-manrope text-base font-bold text-white transition-all duration-300 hover:bg-green-vivo-500"
            >
              Planejar Meu Rio
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center gap-12">
          <div className="w-full overflow-hidden rounded-[24px] border border-white/10 bg-night-500 shadow-player">
            <div className="relative h-[304px] w-full overflow-hidden">
              <Image
                src={images.playlistCover}
                alt="Capa da playlist Onda Diferente"
                fill
                className="object-cover"
                sizes="616px"
              />
              <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-[#1db954] py-[7px] pl-3 pr-3.5">
                <Image src={images.liveDot} alt="" width={8} height={8} />
                <span className="font-manrope text-sm font-extrabold tracking-[0.84px] text-white">
                  TOCANDO AGORA
                </span>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 px-5 py-[18px]">
              <p className="font-manrope text-[22px] font-extrabold text-[#fffff0]">
                Onda Diferente
              </p>
              <p className="font-manrope text-sm font-medium text-[#aac8af]">
                Anitta, Ludmilla & convidados · Funk Carioca
              </p>

              <div className="w-full pt-2">
                <div className="h-1.5 overflow-hidden rounded-[3px] bg-white/15">
                  <div
                    className={`h-full rounded-[3px] bg-[#1db954] transition-all duration-300 ${playing ? "w-[60%]" : "w-[118px] max-w-[20%]"}`}
                  />
                </div>
                <div className="mt-1.5 flex justify-between font-manrope text-[11px] font-semibold text-[#aac8af]">
                  <span>1:14</span>
                  <span>3:02</span>
                </div>
              </div>

              <button
                type="button"
                aria-label={playing ? "Pausar" : "Reproduzir"}
                onClick={() => setPlaying((p) => !p)}
                className="transition-opacity duration-200 hover:opacity-80"
              >
                <Image
                  src={images.playerControls}
                  alt=""
                  width={370}
                  height={60}
                  className="h-[60px] w-auto max-w-full"
                />
              </button>
            </div>

            <div className="flex justify-center px-5 pb-[22px] pt-1">
              <a
                href="#"
                className="inline-flex h-[52px] w-full max-w-[332px] items-center justify-center gap-2.5 rounded-full bg-[#1db954] font-manrope text-base font-extrabold text-[#04200a] transition-all duration-300 hover:brightness-105"
              >
                <Image src={images.spotifyGlyph} alt="" width={22} height={22} />
                Ouvir no Spotify
              </a>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 py-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[rgba(112,235,251,0.35)] bg-text-body px-[15px] py-[9px] font-manrope text-base font-bold text-cyan-tag transition-all duration-200 hover:border-cyan-tag"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="w-full">
            <p className="mb-4 text-center font-manrope text-base font-extrabold tracking-[1.28px] text-green-vivo-300">
              PRA TODOS OS MOMENTOS
            </p>
            <div className="flex justify-center overflow-x-auto pb-2 md:overflow-visible">
              <div className="flex shrink-0 items-center justify-center gap-4 rounded-2xl bg-yellow-brand p-1 md:gap-4">
                {carouselItems.map((item) => (
                  <article
                    key={item.title}
                    className="group relative w-[202px] shrink-0 overflow-hidden rounded-2xl border border-white bg-night-500 pb-2 transition-all duration-300 hover:-translate-y-1"
                  >
                  <div className="relative h-[202px] w-full overflow-hidden rounded-t-2xl border-l border-r border-t border-white">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="202px"
                    />
                  </div>
                  <p className="px-2 pb-1 pl-[19px] pt-4 font-manrope text-sm font-bold text-[#fffff0]">
                    {item.title}
                  </p>
                  <button
                    type="button"
                    aria-label={`Reproduzir ${item.title}`}
                    className="absolute bottom-12 left-2 transition-transform duration-200 hover:scale-105"
                  >
                    <Image src={images.playSmall} alt="" width={46} height={46} />
                  </button>
                </article>
              ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
