import { features } from "@/lib/data";

export default function Features() {
  return (
    <section
      id="product"
      className="bg-zinc-950 py-24 sm:py-32 border-t border-zinc-900"
      aria-labelledby="features-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-16">
          <div className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            What&apos;s Inside
          </div>
          <h2
            id="features-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
          >
            Everything You Need.
            <br />
            Nothing You Don&apos;t.
          </h2>
          <p className="text-zinc-500 text-base max-w-xl leading-relaxed">
            HACKED V1 covers every phase of the hackathon lifecycle —
            built for student founders who want to ship fast and learn faster.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <article
              key={feature.id}
              className="group flex flex-col gap-3 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition-all duration-200"
              aria-label={feature.title}
            >
              <span className="text-2xl" role="img" aria-label={feature.title}>
                {feature.icon}
              </span>
              <h3 className="text-sm font-bold text-white">{feature.title}</h3>
              <p className="text-xs text-zinc-500 leading-relaxed">
                {feature.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
