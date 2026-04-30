import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="px-5 pb-16 pt-6 sm:pb-20 sm:pt-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-14 flex items-center justify-between">
          <div className="h-12 w-40 overflow-hidden rounded bg-black sm:h-14 sm:w-48">
            <Image
              src="/helpful-rabin-logo.png"
              alt="Helpful Rabin"
              width={336}
              height={192}
              className="h-full w-full object-cover object-center"
              priority
            />
          </div>
          <a
            href="#book-call"
            className="hidden h-11 items-center justify-center rounded-md bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-[#24335d] sm:inline-flex"
          >
            Book Free Consultation
          </a>
        </header>

        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#cfeaff] bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
              <CheckCircle2 size={16} className="text-[#5d8dff]" aria-hidden="true" />
              Free 1:1 Digital Marketing Consultation
            </div>

            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-normal text-slate-950 sm:text-6xl lg:text-7xl">
              Get More Qualified Leads Every Month
            </h1>

            <p className="mt-6 max-w-2xl text-xl leading-8 text-slate-600">
              Without wasting money on random marketing that doesn&apos;t bring
              real customers
            </p>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Get a clear, customized marketing plan for your business based on
              what is working, what is not, and what to fix next.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#book-call"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#635bff] to-[#48b8ff] px-7 text-base font-semibold text-white shadow-lg shadow-blue-200/70 transition hover:translate-y-[-1px] hover:shadow-xl"
              >
                Book Free Consultation
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
            <p className="text-sm font-semibold uppercase tracking-normal text-[#635bff]">
              This is for you if
            </p>
            <p className="mt-4 text-3xl font-semibold leading-tight text-slate-950">
              Your business is getting visibility but not enough real leads.
            </p>
            <p className="mt-5 text-base leading-7 text-slate-600">
              This free consultation is for business owners who want a simple
              and practical growth plan.
            </p>
            <div className="mt-7 border-t border-slate-200 pt-6">
              <p className="text-sm font-semibold text-slate-950">
                You will walk away with:
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                A customized marketing plan for your business and a clear next
                step to grow consistently.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
