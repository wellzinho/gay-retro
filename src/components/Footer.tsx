const footerLinks = [
  { label: "Experiencias", href: "#experiencias" },
  { label: "Quem somos", href: "#quem-somos" },
  { label: "FAQ", href: "#faq" },
  { label: "Guia gratis", href: "#hero" },
];

const socialLinks = [
  { label: "Instagram", href: "#" },
  { label: "TikTok", href: "#" },
  { label: "WhatsApp", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-night-300 px-5 py-12 text-white md:px-10 xl:px-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
          <div>
            <p className="font-slab text-2xl font-bold tracking-[-0.48px]">
              Rio Gay Guide
            </p>
            <p className="mt-2 font-fraunces text-lg text-cyan-accent">
              feel Welcome. feel Safe. feel Rio.
            </p>
          </div>

          <div className="flex flex-col gap-6 lg:items-end">
            <nav
              className="flex flex-wrap gap-x-6 gap-y-3 font-manrope text-[15px] font-medium text-[#e3dddd]"
              aria-label="Links do rodapé"
            >
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition-colors duration-200 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-accent"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap gap-4 font-manrope text-sm text-night-200">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-8 font-manrope text-[12.5px] text-night-200">
          © 2026 Rio Gay Guide. Todos os direitos reservados. Termos de uso |
          Politica de privacidade
        </p>
      </div>
    </footer>
  );
}
