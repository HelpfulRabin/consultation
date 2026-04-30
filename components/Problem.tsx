import { AlertCircle } from "lucide-react";

export default function Problem() {
  return (
    <section className="border-y border-slate-200 bg-white px-5 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.78fr_1.22fr]">
        <div>
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-md bg-[#f0f8ff] text-[#5d8dff]">
            <AlertCircle aria-hidden="true" size={22} />
          </div>
          <h2 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
            If visibility is not turning into leads, something needs to change.
          </h2>
        </div>
        <div className="text-lg leading-8 text-slate-600">
          <p>
            Random marketing can take your time and money without bringing real
            customers. In this free consultation, we review your current
            marketing and growth problems so you can see what is working, what
            is not, and what to fix next.
          </p>
        </div>
      </div>
    </section>
  );
}
