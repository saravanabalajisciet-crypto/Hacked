import { stats } from "@/lib/data";

export default function Story() {
  return (
    <section
      id="story"
      className="bg-zinc-950 py-24 sm:py-32"
      aria-labelledby="story-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Text */}
          <div className="flex flex-col gap-6">
            <div className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
              Our Story
            </div>
            <h2
              id="story-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
            >
              Built From
              <br />
              Experience.
            </h2>
            <div className="flex flex-col gap-4 text-zinc-400 text-base leading-relaxed">
              <p>
                HACKED wasn&apos;t designed in theory. It was built from
                the ground up after participating in <strong className="text-zinc-200">21+ hackathons</strong> — watching
                what worked, what fell apart, and what separated finishers from
                winners.
              </p>
              <p>
                After too many late-night scrambles, missed deadlines, and
                disorganized builds, we started documenting every lesson.
                Slowly, a system emerged. A way to go from idea to submission
                without burning out.
              </p>
              <p>
                That system is HACKED — a Notion-based Hackathon Operating
                System that handles everything from idea validation to
                post-hackathon reflection.
              </p>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col gap-1 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors duration-200"
              >
                <span className="text-3xl sm:text-4xl font-black text-white leading-none">
                  {stat.value}
                </span>
                <span className="text-sm text-zinc-500 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
