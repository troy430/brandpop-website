import { SITE } from "@/lib/site";

export function ServicesLedger() {
  const others = SITE.services.filter((s) => !s.performance);
  return (
    <section
      id="services"
      className="mx-auto max-w-[1240px] px-5 py-16 md:px-14 md:py-[96px]"
    >
      <p className="kicker mb-[18px]">also · so new leads don’t go cold too</p>
      <h2 className="mb-[18px] max-w-[26ch] font-serif text-[26px] font-[420] leading-[1.12] tracking-[-0.01em] md:text-[36px]">
        The same AI, catching leads before they go stale.
      </h2>
      <p className="mb-[40px] max-w-[58ch] text-[16px] font-light text-ink-soft">
        Every service is done-for-you. We design it, launch it, watch it around
        the clock, and report the results.
      </p>

      <ul className="border-t border-ink">
        {others.map((service) => (
          <li
            key={service.num}
            className="grid grid-cols-1 gap-x-8 gap-y-1.5 border-b border-rule py-5 transition-colors hover:bg-lime/10 md:grid-cols-[1fr_1.6fr] md:items-baseline"
          >
            <h3 className="font-serif text-[19px] font-[460] md:text-[22px]">
              {service.name}
            </h3>
            <p className="text-[14.5px] font-light text-ink-soft">
              {service.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
