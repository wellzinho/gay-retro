export type Testimonial = {
  id: string;
  author: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "diego",
    author: "Diego M. | Cidade do Mexico | Tour Privado + Carioca Experience",
    quote:
      '"Ja fui ao Rio tres vezes. Foi a primeira que me senti de fato local. O guia do Tour Privado nos levou a um mirante acima da cidade no por do sol que nunca vi em nenhum blog de viagem — e conhecia todo mundo na festa para a qual fomos naquela noite. Valeu cada real e muito mais."',
  },
];
