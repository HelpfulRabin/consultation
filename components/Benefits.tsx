import { Check } from "lucide-react";

const benefits = [
  "Find out why your current marketing is not bringing enough leads",
  "See what is wasting your time or money right now",
  "Get a customized marketing plan for your business",
  "Learn what to fix first for better leads and better ROI",
  "Walk away with a clear next step to grow consistently",
];

const steps = [
  "Book your free 1:1 consultation",
  "We review your current marketing and growth problems",
  "You get a customized strategy for your business",
];

export default function Benefits() {
  return (
    <section className="px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-normal text-[#635bff]">
            How You Benefit From This Consultation
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
            A simple and practical growth plan for better leads.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-md bg-[#edf7ff] text-[#4f9cff]">
                <Check size={18} aria-hidden="true" />
              </div>
              <p className="text-sm font-medium leading-6 text-slate-800">
                {benefit}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-slate-200 pt-10">
          <p className="text-sm font-semibold uppercase tracking-normal text-[#635bff]">
            Process of This Consultation
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step} className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-md bg-slate-950 text-sm font-semibold text-white">
                  {index + 1}
                </div>
                <p className="text-base font-semibold leading-6 text-slate-950">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
