const steps = [
  "You send us the old estimates and the leads that went quiet.",
  "The AI texts each person, one at a time, in your name. No blasts.",
  "Replies get answered in seconds, day or night. Questions handled.",
  "Interested people book straight onto your calendar. You get the report.",
] as const;

export function DbrFeature() {
  return (
    <section
      id="reactivation"
      className="mx-auto max-w-[1240px] px-5 py-16 md:px-14 md:py-[96px]"
    >
      <p className="kicker mb-[18px]">what we do · database reactivation</p>
      <h2 className="mb-[18px] max-w-[22ch] font-serif text-[32px] font-[420] leading-[1.1] tracking-[-0.015em] md:text-[56px]">
        Your old estimates are{" "}
        <span className="hl">leads you already paid for.</span>
      </h2>
      <p className="mb-[52px] max-w-[60ch] text-[16.5px] font-light text-ink-soft md:text-[18px]">
        Most never closed because nobody followed up. We follow up: a
        conversation by text, personal to each person, until they book or tell
        us no.
      </p>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.2fr_1fr] md:gap-[72px]">
        <div>
          <ol className="border-t border-ink">
            {steps.map((step, i) => (
              <li
                key={step}
                className="grid grid-cols-[40px_1fr] items-baseline gap-x-5 border-b border-rule py-5"
              >
                <span className="font-mono text-[13px] text-ink-faint">
                  0{i + 1}
                </span>
                <span className="text-[16px] font-light text-ink md:text-[17px]">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <p className="mb-2.5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink-faint">
            Exhibit B — real campaign, unnamed
          </p>
          <div className="border border-ink bg-[#FDFCF7] p-7 shadow-[6px_6px_0_var(--ink)] md:p-9">
            <p className="font-sans text-[15px] font-medium text-ink">
              Oregon solar installer
            </p>
            <div className="mt-6 flex items-end gap-5">
              <span className="font-mono text-[72px] font-semibold leading-none text-booked md:text-[96px]">
                10
              </span>
              <span className="pb-2 font-serif text-[20px] font-[420] leading-[1.15] md:text-[24px]">
                appointments booked
                <br />
                from 500 old quotes
              </span>
            </div>
            <div className="mt-7 flex gap-8 border-t border-dashed border-rule pt-5 font-mono text-ink">
              <div>
                <div className="text-[22px]">2.0%</div>
                <div className="text-[11px] uppercase tracking-[0.08em] text-ink-faint">
                  booked rate
                </div>
              </div>
              <div>
                <div className="text-[22px]">10 days</div>
                <div className="text-[11px] uppercase tracking-[0.08em] text-ink-faint">
                  to get there
                </div>
              </div>
            </div>
          </div>
          <p className="mt-5 font-mono text-[12px] leading-[1.8] text-ink-soft">
            booked means on the calendar. what the installer closed is their
            sales team’s number, not ours. your list will land wherever it
            lands.
          </p>
        </div>
      </div>
    </section>
  );
}
