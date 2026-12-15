import { OpenChatButton } from "@/components/chat/OpenChatButton";
import { SITE } from "@/lib/site";

export function TryItLive() {
  return (
    <section
      id="try"
      className="mx-auto max-w-[1240px] px-5 py-16 md:px-14 md:py-[110px]"
    >
      <p className="kicker mb-[18px]">the proof · try it yourself</p>
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-[72px]">
        <div>
          <h2 className="mb-[18px] max-w-[24ch] font-serif text-[30px] font-[420] leading-[1.12] tracking-[-0.01em] md:text-[46px]">
            Don’t take our word for it.{" "}
            <em className="font-[460] italic">Get texted like an old lead.</em>
          </h2>
          <p className="mb-7 max-w-[58ch] text-[16.5px] text-ink-soft">
            That bubble in the corner is the same AI we run on client lists.
            Tell it what you sell and it plays your business, reaching out to
            someone who got a quote months ago and went quiet. You play that
            person. Reply however you like and see whether it earns the
            booking.
          </p>
          <p className="font-mono text-[13px] text-ink-soft">
            <span className="star-mark">*</span>&nbsp; no script, no canned
            demo. one conversation, one person at a time. never a blast.
          </p>

          <div className="mt-8 border-t border-dashed border-rule pt-6">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-faint">
              or call the voice receptionist
            </p>
            <a
              href={SITE.demoVoiceHref}
              className="font-mono text-[18px] font-semibold text-ink underline decoration-dashed decoration-ink-faint underline-offset-4 hover:decoration-solid"
            >
              {SITE.demoVoicePhone}
            </a>
            <p className="mt-2 max-w-[48ch] text-[14px] font-light text-ink-soft">
              Same AI, answering a phone instead of a chat window. No script
              on that end either.
            </p>
          </div>
        </div>

        <div className="max-w-[440px] rounded-[22px] bg-night px-[26px] py-[30px] shadow-[0_24px_60px_-12px_rgba(9,9,13,0.45)]">
          <p className="mb-[18px] font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F4EF]/40">
            tell it what you sell — be the lead who went quiet
          </p>
          <OpenChatButton
            message="Show me how you'd text one of my old leads"
            className="btn-lime w-full px-[26px] py-[13px] text-[15px]"
          >
            Text me like an old lead
          </OpenChatButton>
          <p className="mt-4 text-center font-mono text-[10.5px] tracking-[0.08em] text-[#F4F4EF]/35">
            replies in about a second · that’s the product
          </p>
        </div>
      </div>
    </section>
  );
}
