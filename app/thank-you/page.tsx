import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Mail, MessageCircle } from "lucide-react";

export const metadata = {
  title: "Thank You | Helpful Rabin",
  description: "Your free 1:1 digital marketing consultation request has been received.",
};

export default function ThankYouPage() {
  return (
    <main className="min-h-screen bg-white px-5 py-8 text-slate-950">
      <section className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-3xl flex-col items-center justify-center text-center">
        <div className="mb-10 h-16 w-48 overflow-hidden rounded bg-black">
          <Image
            src="/helpful-rabin-logo.png"
            alt="Helpful Rabin"
            width={336}
            height={192}
            className="h-full w-full object-cover object-center"
            priority
          />
        </div>

        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#ecf7ff] text-[#5d8dff]">
          <CheckCircle2 aria-hidden="true" size={30} />
        </div>

        <h1 className="max-w-2xl text-4xl font-semibold tracking-normal text-slate-950 sm:text-5xl">
          Your free consultation request is received.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
          I will review your details and get back to you with the next step for
          your free 1:1 digital marketing consultation.
        </p>

        <div className="mt-9 grid w-full gap-3 text-left sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <Mail className="mb-4 text-[#5d8dff]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-950">
              Check your email
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Keep an eye on your active email for consultation details.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <MessageCircle className="mb-4 text-[#635bff]" aria-hidden="true" />
            <h2 className="text-base font-semibold text-slate-950">
              Stay available on WhatsApp
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              I may contact you there to confirm the best time for your call.
            </p>
          </div>
        </div>

        <Link
          href="https://wa.me/9779841822789"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex h-12 items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#635bff] to-[#48b8ff] px-6 text-sm font-semibold text-white shadow-lg shadow-blue-200/70 transition hover:translate-y-[-1px] hover:shadow-xl"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Message on WhatsApp
        </Link>
      </section>
    </main>
  );
}
