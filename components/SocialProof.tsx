const proofStats = [
  {
    value: "21+",
    label: "Hackathons Entered",
    detail: "From local to national competitions",
  },
  {
    value: "Multiple",
    label: "Builds Shipped",
    detail: "Real products built under pressure",
  },
  {
    value: "Real",
    label: "Submissions Made",
    detail: "Actual entries, not just experiments",
  },
  {
    value: "Lessons",
    label: "Turned Into a System",
    detail: "Every mistake became part of HACKED",
  },
];

export default function SocialProof() {
  return (
    <section
      className="bg-zinc-950 py-24 sm:py-32 border-t border-zinc-900"
      aria-labelledby="proof-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center mb-16">
          <div className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            Why Trust It
          </div>
          <h2
            id="proof-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
          >
            Not Built in a Classroom.
          </h2>
          <p className="text-zinc-500 text-base max-w-xl leading-relaxed">
            HACKED comes from real hackathon experience — not theory,
            not borrowed frameworks.
          </p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {proofStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-3 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors duration-200"
            >
              <span className="text-3xl sm:text-4xl font-black text-white leading-none">
                {stat.value}
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-zinc-200">
                  {stat.label}
                </span>
                <span className="text-xs text-zinc-600 leading-snug">
                  {stat.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
