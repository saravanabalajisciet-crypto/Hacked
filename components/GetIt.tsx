import {
  PRODUCT_NAME,
  PRODUCT_PRICE,
  NOTION_TEMPLATE_URL,
  GPAY_NUMBER,
  GPAY_NAME,
} from "@/lib/config";

export default function GetIt() {
  return (
    <section
      id="get"
      className="bg-zinc-950 py-24 sm:py-32 border-t border-zinc-900"
      aria-labelledby="get-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center mb-16">
          <div className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            Get It
          </div>
          <h2
            id="get-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
          >
            Ready to Hack Smarter?
          </h2>
          <p className="text-zinc-500 text-base max-w-xl leading-relaxed">
            Get {PRODUCT_NAME} and turn your next hackathon into a structured
            build journey.
          </p>
        </div>

        {/* Pricing + Payment layout */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Pricing card */}
          <div className="flex flex-col gap-6 p-8 rounded-2xl bg-zinc-900 border border-zinc-800">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                Price
              </span>
              <span className="text-4xl font-black text-white">
                {PRODUCT_PRICE}
              </span>
            </div>

            <ul className="flex flex-col gap-3" aria-label="Included in HACKED V1">
              {[
                "Complete Notion Hackathon OS",
                "Hackathon Planning System",
                "Idea Validation Framework",
                "Team Organization Tools",
                "Project & Submission Tracker",
                "Pitch Preparation Guide",
                "Post-Hackathon Reflection",
                "Lifetime access after purchase",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-zinc-400">
                  <svg
                    className="w-4 h-4 text-green-400 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={NOTION_TEMPLATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center w-full px-6 py-3.5 bg-white text-zinc-950 text-sm font-bold rounded-xl hover:bg-zinc-100 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Get HACKED V1
            </a>
          </div>

          {/* GPay payment card */}
          <div className="flex flex-col gap-5 p-8 rounded-2xl bg-zinc-900 border border-zinc-800">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                Pay via GPay
              </span>
              <h3 className="text-lg font-bold text-white">Send Payment</h3>
              <p className="text-sm text-zinc-500">
                Pay directly using Google Pay to the number below.
              </p>
            </div>

            {/* GPay number display */}
            <div className="flex flex-col gap-3 p-5 rounded-2xl bg-zinc-800 border border-zinc-700">
              {/* GPay icon + label */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl font-black text-white shrink-0"
                  style={{ background: "linear-gradient(135deg, #4285F4, #34A853, #FBBC05, #EA4335)" }}
                  aria-hidden="true"
                >
                  G
                </div>
                <div>
                  <p className="text-xs text-zinc-500 font-medium">Google Pay</p>
                  <p className="text-white text-sm font-semibold">{GPAY_NAME}</p>
                </div>
              </div>

              {/* Phone number — large and easy to copy */}
              <div className="flex flex-col gap-1 mt-1">
                <p className="text-xs text-zinc-600 uppercase tracking-wider font-medium">
                  GPay Number
                </p>
                <p
                  className="text-3xl font-black text-white tracking-widest select-all"
                  aria-label={`GPay number: ${GPAY_NUMBER}`}
                >
                  {GPAY_NUMBER}
                </p>
                <p className="text-xs text-zinc-600">Tap and hold to copy</p>
              </div>
            </div>

            <p className="text-xs text-zinc-600 leading-relaxed">
              After payment, send a screenshot to our Instagram or LinkedIn with
              your email — we will share the HACKED V1 Notion template link
              within 24 hours.
            </p>

            {/* Safety note */}
            <div className="p-3 rounded-xl bg-zinc-800/60 border border-zinc-700/60">
              <p className="text-xs text-zinc-500 leading-relaxed">
                <strong className="text-zinc-400">Note:</strong> Only send
                payment to the number shown above. Never share your UPI PIN,
                card number, or banking password with anyone.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
