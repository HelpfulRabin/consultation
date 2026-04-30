import { Clock3 } from "lucide-react";

export default function Urgency() {
  return (
    <section className="bg-slate-950 px-5 py-14 text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white/10 text-[#73c6ff]">
            <Clock3 aria-hidden="true" size={24} />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-[#90d4ff]">
              Limited Free Consultation Slots
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-normal sm:text-3xl">
              Book the Call
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-300">
              1:1 Consultation. Customized Strategy for Your Business.
            </p>
          </div>
        </div>

        <a
          href="#book-call"
          className="inline-flex h-12 items-center justify-center rounded-md bg-white px-6 text-sm font-semibold text-slate-950 transition hover:bg-[#eaf7ff]"
        >
          Book Free Consultation
        </a>
      </div>
    </section>
  );
}
