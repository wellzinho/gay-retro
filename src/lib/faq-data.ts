export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  {
    id: "seguranca",
    question: "E realmente seguro viajar como gay no Rio?",
    answer:
      "Sim — o Rio Gay Guide existe exatamente por isso. O Rio tem uma cena LGBTQ+ vibrante e acolhedora, mas, como em qualquer grande cidade, saber onde ir faz toda a diferença. Nosso mapa de PINs destaca os lugares gay-friendly verificados e indica áreas a evitar em certos horários, para você aproveitar ao máximo com a segurança de quem conhece a cidade por dentro. Nossos guias e planejadores são gays cariocas que navegam por essa cidade todos os dias.",
  },
  {
    id: "pagamento",
    question: "O pagamento e aprovado na hora? Quando recebo o que comprei?",
    answer:
      "Sim. O checkout e via Stripe — uma das plataformas de pagamento mais seguras do mundo. Apos a confirmacao, o VIP Pass e o mapa chegam imediatamente no seu e-mail. Para o Carioca Experience (roteiro personalizado), voce recebe em ate 48 horas uteis. Para o Tour Privado, a equipe entra em contato via WhatsApp para confirmar disponibilidade e data.",
  },
  {
    id: "cartao",
    question: "Aceita cartão de crédito internacional?",
    answer:
      "Com certeza. Aceitamos todos os principais cartoes internacionais via Stripe: Visa, Mastercard, American Express e outros. O preco e exibido em reais, mas o seu banco faz a conversao automaticamente para a sua moeda. Nenhum custo extra cobrado por nos.",
  },
  {
    id: "garantia",
    question: "E se eu não gostar? Tem garantia?",
    answer:
      "Queremos que voce tenha a melhor experiencia possivel. Se por qualquer motivo nao estiver satisfeito com o VIP Pass ou o Carioca Experience, entre em contato em ate 7 dias apos a compra e resolvemos. Para o Tour Privado, cancelamentos com mais de 48 horas de antecedencia sao reembolsados integralmente.",
  },
  {
    id: "humano",
    question: "O Carioca Experience e feito por um ser humano de verdade?",
    answer:
      "Sim, 100%. Cada roteiro e criado por um membro da nossa equipe — moradores locais que vivem e respiram o Rio. Apos a compra, voce preenche um formulario rapido sobre seu estilo, datas e interesses. Com essas informacoes, montamos um plano feito sob medida. Nada de template generico ou automatizacao.",
  },
  {
    id: "privado",
    question: "Os tours privados sao mesmo exclusivos para o meu grupo?",
    answer:
      "Totalmente. Privado significa privado — o guia e seu, o transporte e do seu grupo (ate 4 pessoas) e o roteiro acontece no seu ritmo. Nao tem outros turistas dividindo o espaco, nao tem onibus compartilhado. E a sua experiencia do Rio, sem dividir com ninguem.",
  },
  {
    id: "portugues",
    question: "Preciso falar português para aproveitar?",
    answer:
      "De forma alguma. Todo o atendimento e disponivel em ingles e espanhol. Os guias dos tours privados sao fluentes em ingles. O VIP Pass e todos os materiais digitais estao disponiveis em ingles. O Rio Gay Guide foi construido pensando no viajante internacional — voce nao precisa de nenhuma palavra em portugues para aproveitar tudo.",
  },
];
