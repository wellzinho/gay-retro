"use client";

import Image from "next/image";
import { images } from "@/lib/images";
import { useInView } from "@/hooks/useInView";

const products = [
  {
    id: "vip",
    title: "VIP Pass",
    price: "R$ 99 (aprox. USD 19)",
    description:
      "Desbloqueie o mapa secreto com os melhores pontos gays do Rio + descontos exclusivos em bares, restaurantes e hoteis. Tudo o que os locais sabem, agora e seu.",
    includes: [
      "Mapa secreto com mais de 200 pontos gay-friendly verificados",
      "Descontos exclusivos com parceiros (hotéis, bares, restaurantes)",
      "Passe VIP digital de identidade",
      "Entrega imediata — 24 horas por dia, 7 dias por semana",
      "Um único desconto de hotel já cobre o custo do Passe.",
    ],
    cta: "Quero o VIP Pass",
    badge: "Low Ticket | Para quem: Primeira visita, viajante solo, casais",
    badgeBg: "bg-green-vivo-100",
    badgeColor: "text-green-vivo-300",
    image: images.vipPass,
    featured: false,
  },
  {
    id: "carioca",
    title: "Carioca experiênce",
    price: "R$ 299 — R$ 499 (aprox. USD 59 a 99)",
    description:
      "Um roteiro 100% personalizado, criado por um especialista local gay, é só contar suas datas e a vibe, e nós montamos sua viagem perfeita. VIP Pass incluído.",
    includes: [
      "Opções: 1 dia no Rio / Fim de semana / Uma semana completa",
      "Roteiro criado por especialista local gay (não é template — é feito para você)",
      "Personalizado para suas datas, estilo e interesses",
      "Suporte via WhatsApp com seu planejador",
      "VIP Pass incluído (valor R$ 99)",
    ],
    cta: "Planejar Meu Rio",
    badge: "Mid Ticket | Para quem: Casais, planejadores, quem quer experiência",
    badgeBg: "bg-cyan-pale",
    badgeColor: "text-cyan-mid",
    image: images.cariocaExperience,
    featured: true,
    popular: true,
  },
  {
    id: "tour",
    title: "Tour Privado",
    price: "R$ 600 — R$ 1.800 (aprox. USD 119 a 349) | R$ 300/hora",
    description:
      "Um tour guiado completamente privado pelos pontos mais icônicos do Rio,  praias, trilhas, favelas e cultura, exclusivo para o seu grupo (até 4 pessoas). VIP Pass incluído.",
    includes: [
      "7 opções de tour: praia de nudismo (Abricó), trilha (Pedra Bonita), favela (Rocinha), noite, cachoeiras, museu e personalizado",
      "Guia privativo carioca — exclusivo para o seu grupo (até 4 pessoas)",
      "Transporte incluído",
      "Mínimo 2h, máximo 6h",
      "VIP Pass incluído (valor R$ 99)",
    ],
    cta: "Reservar Tour Privado",
    badge:
      "High Ticket | Para quem: Casais premium, grupos de aniversario, bucket list",
    badgeBg: "bg-green-vivo-100",
    badgeColor: "text-green-vivo-300",
    image: images.tourPrivado,
    featured: false,
  },
] as const;

export default function ProductsSection() {
  const { ref, isVisible } = useInView(0.1);

  return (
    <section
      id="experiencias"
      ref={ref as React.RefObject<HTMLElement>}
      className={`bg-paper py-12 md:py-16 lg:py-[88px] ${isVisible ? "visible" : ""} reveal`}
    >
      <div className="section-container flex flex-col gap-12">
        <div className="max-w-[1280px]">
          <p className="section-eyebrow">Escolha sua experiência</p>
          <h2 className="section-title mt-4 lg:mt-6">
            Até onde voce quer ir?
          </h2>
          <p className="section-subtitle mt-4 max-w-[1078px] lg:mt-6">
            Cada viagem ao Rio é diferente. Escolha a experiência que combina
            com a sua vibe ou combine tudo para a semana definitiva no Rio
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {products.map((product) => (
            <article
              key={product.id}
              className={`group relative flex flex-col gap-3.5 overflow-hidden rounded-[28px] border px-6 py-7 transition-all duration-300 hover:-translate-y-1 ${
                product.featured
                  ? "border-[rgba(112,235,251,0.35)] border-[1.5px] bg-night-300 shadow-featured xl:rounded-[30px]"
                  : "border-[rgba(4,20,20,0.1)] bg-white shadow-product"
              }`}
            >
              {"popular" in product && product.popular && (
                <span className="absolute left-9 top-9 z-10 rounded-full bg-yellow-brand px-3.5 py-[7px] font-manrope text-[11px] font-bold tracking-[0.44px] text-night-300">
                  Mais popular
                </span>
              )}

              <div className="relative">
                <div className="relative aspect-[357/233] w-full overflow-hidden rounded-[18px]">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-500 ease-smooth group-hover:scale-[1.02]"
                    sizes="(max-width: 1280px) 100vw, 405px"
                  />
                </div>
                <div
                  className={`absolute bottom-0 left-0 right-0 ${product.badgeBg} px-4 py-2`}
                >
                  <p
                    className={`font-manrope text-sm font-bold tracking-[0.28px] ${product.badgeColor}`}
                  >
                    {product.badge}
                  </p>
                </div>
              </div>

              <h3
                className={`font-slab text-[clamp(1.25rem,2vw,1.6875rem)] font-bold leading-[1.06] tracking-[-0.54px] ${product.featured ? "text-white" : "text-night-300"}`}
              >
                {product.title}
              </h3>

              <p
                className={`font-slab text-[19px] font-bold ${product.featured ? "text-yellow-brand" : "text-green-vivo-300"}`}
              >
                {product.price}
              </p>

              <p
                className={`font-manrope text-base leading-[1.5] ${product.featured ? "text-night-100" : "text-text-body"}`}
              >
                {product.description}
              </p>

              <div
                className={`font-manrope text-base leading-[1.68] ${product.featured ? "text-night-100" : "text-text-body"}`}
              >
                <p
                  className={`mb-0 font-bold text-lg ${product.featured ? "text-yellow-brand" : "text-green-vivo-300"}`}
                >
                  O que inclui:
                </p>
                <ul className="mt-0 list-none space-y-0 pl-0">
                  {product.includes.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <a
                href="#"
                className="mt-auto inline-flex h-[54px] min-h-[54px] items-center justify-center rounded-full bg-green-vivo-300 px-6 font-manrope text-base font-bold text-white transition-all duration-300 hover:bg-green-vivo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-vivo-300"
              >
                {product.cta}
              </a>
            </article>
          ))}
        </div>

        <p className="text-center font-manrope text-base font-medium text-text-muted">
          Disponibilidade limitada, máximo 1 tour por dia.{" "}
          <span className="font-bold">Reserve com antecedência</span>
        </p>
      </div>
    </section>
  );
}
