import { SITE } from "@/lib/site";

const thread = [
  {
    from: "ai",
    text: "Hi Dave, it’s the team at Cascade Solar. You got a quote from us a while back — we’re booking free site visits this month. Still thinking about it?",
    time: "6:12 PM · delivered",
    delay: "msg-d1",
  },
  {
    from: "lead",
    text: "yeah we never pulled the trigger. electric bill keeps going up lol",
    time: "11:41 PM",
    delay: "msg-d2",
  },
  {
    from: "ai",
    text: "Totally get it. We have Tuesday 2:15 or Thursday 10:30 for the site visit. Either work?",
    time: "11:42 PM · delivered",
    delay: "msg-d3",
  },
  {
    from: "lead",
    text: "tuesday works!",
    time: "11:46 PM",
    delay: "msg-d4",
  },
] as const;

function SmsExhibit() {
  return (
    <div>
      <p className="mb-2.5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-ink-faint">
        Exhibit A — example thread
      </p>
      <div className="max-w-[400px] rounded-[22px] bg-night px-[22px] pb-[22px] pt-[26px] shadow-[0_24px_60px_-12px_rgba(9,9,13,0.45),0_4px_16px_rgba(9,9,13,0.25)]">
        <div className="mb-1.5 flex items-baseline justify-between border-b border-white/10 pb-3.5">
          <span className="font-sans text-[14px] font-medium text-[#F4F4EF]">
            Dave Mitchell
          </span>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-dead">
            lead · old quote
          </span>
        </div>
        <p className="mb-3 text-center font-mono text-[10px] tracking-[0.08em] text-[#F4F4EF]/35">
          text message · sms
        </p>

        {thread.map((msg) => (
          <div
            key={msg.time}
            className={`msg-in ${msg.delay} mb-3 ${msg.from === "ai" ? "text-right" : ""}`}
          >
            <span
              className={`inline-block max-w-[85%] rounded-[14px] px-3.5 py-2.5 text-left font-sans text-[13.5px] font-light leading-[1.45] ${
                msg.from === "ai"
                  ? "rounded-br-[4px] bg-lime text-ink"
                  : "rounded-bl-[4px] bg-night-soft text-[#E8E8E2]"
              }`}
            >
              {msg.text}
            </span>
            <span className="mt-1 block font-mono text-[10px] tracking-[0.05em] text-[#F4F4EF]/40">
              {msg.time}
            </span>
          </div>
        ))}

        <p className="msg-in msg-d5 mt-4 border-t border-dashed border-lime/35 pt-3.5 font-mono text-[11.5px] tracking-[0.06em] text-lime">
          ✱ APPOINTMENT BOOKED — TUE 2:15 PM · 11:47 PM
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 px-5 pb-10 pt-12 md:grid-cols-[1.55fr_1fr] md:gap-[72px] md:px-14 md:pb-[72px] md:pt-[88px]">
      <div>
        <p className="mb-[26px] flex items-center gap-3.5 font-mono text-[15px] font-medium tracking-[0.08em] text-ink-soft before:h-px before:w-11 before:bg-ink before:content-['']">
          <span className="font-mono text-[28px] font-semibold tracking-[0.02em] text-ink md:text-[40px]">
            11:47 PM
          </span>
          tuesday
        </p>

        <h1 className="mb-[30px] font-serif text-[38px] font-[420] leading-[1.08] tracking-[-0.015em] md:text-[64px]">
          We book the jobs you{" "}
          <span className="hl">already paid&nbsp;for.</span>
        </h1>

        <p className="mb-[38px] max-w-[52ch] text-[16px] font-light text-ink-soft md:text-[18.5px]">
          Old estimates, missed calls, after-hours form fills. Our AI texts and
          calls them back in your name and puts the appointment on your
          calendar. We build it, run it, monitor it 24/7, and send you the
          report.
        </p>

        <div className="mb-[34px] flex flex-wrap items-center gap-7">
          <a
            className="btn-lime px-[26px] py-[13px] text-[15px]"
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book a list review
          </a>
          <a className="btn-ghost text-[13.5px]" href="#try">
            or chat with our AI right now ↓
          </a>
        </div>
      </div>

      <SmsExhibit />
    </section>
  );
}
