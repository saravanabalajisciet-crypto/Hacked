import { NOTION_TEMPLATE_URL } from "@/lib/config";

export default function FinalCTA() {
  return (
    <section
      className="bg-zinc-950 py-24 sm:py-32 border-t border-zinc-900"
      aria-labelledby="final-cta-heading"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-8">
        <h2
          id="final-cta-heading"
          className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
        >
          Your Next Hackathon
          <br />
          Starts Here.
        </h2>
        <p className="text-zinc-500 text-base max-w-lg leading-relaxed">
          Stop going in without a system. HACKED V1 gives you the structure to
          build fast, stay aligned, and submit confidently.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <a
            href={NOTION_TEMPLATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-zinc-950 text-sm font-bold rounded-xl hover:bg-zinc-100 transition-all duration-200 shadow-lg shadow-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Get HACKED V1
          </a>
          <a
            href="#journey"
            className="inline-flex items-center justify-center px-8 py-4 bg-transparent text-white text-sm font-semibold rounded-xl border border-zinc-700 hover:border-zinc-500 hover:bg-zinc-900 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
          >
            Explore the Journey
          </a>
        </div>
      </div>
    </section>
  );
}
