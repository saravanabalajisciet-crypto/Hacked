import { achievements } from "@/lib/data";
import AchievementCard from "./AchievementCard";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="bg-zinc-950 py-24 sm:py-32 border-t border-zinc-900"
      aria-labelledby="achievements-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-16">
          <div className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            Achievements
          </div>
          <h2
            id="achievements-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
          >
            We&apos;ve Competed.
            <br />
            We&apos;ve Placed.
          </h2>
          <p className="text-zinc-500 text-base max-w-xl leading-relaxed">
            HACKED V1 is built on real experience — not theory. These are
            actual results from actual hackathons.
          </p>
        </div>

        {/* Achievement cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.id} achievement={achievement} />
          ))}
        </div>

        <p className="mt-8 text-xs text-zinc-600 text-center">
          More achievements coming as we keep building.
        </p>
      </div>
    </section>
  );
}
