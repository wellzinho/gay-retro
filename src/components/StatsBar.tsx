"use client";

import { useInView, useCountUp } from "@/hooks/useInView";

type StatProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  isActive: boolean;
  decimals?: number;
  display?: string;
};

function StatItem({
  value,
  suffix = "",
  prefix = "",
  label,
  isActive,
  decimals = 0,
  display,
}: StatProps) {
  const count = useCountUp(value, isActive, 1200, decimals);
  const formatted =
    display ??
    `${prefix}${decimals ? count.toFixed(decimals) : Math.round(count).toLocaleString("pt-BR")}${suffix}`;

  return (
    <div className="flex flex-col items-center text-center">
      <p className="stat-number">{formatted}</p>
      <p className="stat-label mt-1 max-w-[220px] px-1 sm:max-w-[270px]">
        {label}
      </p>
    </div>
  );
}

function RatingStat({ isActive }: { isActive: boolean }) {
  const count = useCountUp(4.9, isActive, 1200, 1);

  return (
    <div className="flex flex-col items-center text-center">
      <p className="stat-number">★ {count.toFixed(1)}</p>
      <p className="stat-label mt-1 max-w-[220px] px-1 sm:max-w-[270px]">
        Avaliação em várias resenhas
      </p>
    </div>
  );
}

export default function StatsBar() {
  const { ref, isVisible } = useInView(0.3);

  return (
    <section
      ref={ref as React.RefObject<HTMLElement>}
      className={`w-full py-10 md:py-16 lg:py-20 ${isVisible ? "visible" : ""} reveal`}
      aria-label="Prova social"
    >
      <div className="section-container">
        <div className="grid grid-cols-2 gap-6 sm:gap-8 md:grid-cols-4 md:gap-10 lg:gap-[83px]">
          <StatItem
            value={5000}
            suffix="+"
            label="Viajantes gays por mês"
            isActive={isVisible}
          />
          <StatItem
            value={200}
            suffix="+"
            label="Pontos gay-friendly no Rio"
            isActive={isVisible}
          />
          <StatItem
            value={40}
            suffix="+"
            label="Origem dos nossos viajantes"
            isActive={isVisible}
          />
          <RatingStat isActive={isVisible} />
        </div>
      </div>
    </section>
  );
}
