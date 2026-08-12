import type { Achievement } from "@/lib/data";

interface AchievementCardProps {
  achievement: Achievement;
}

export default function AchievementCard({ achievement }: AchievementCardProps) {
  return (
    <article
      className="group flex flex-col gap-4 p-6 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-zinc-600 transition-all duration-200"
      aria-label={`${achievement.event}: ${achievement.result}`}
    >
      {/* Result badge */}
      <div className="inline-flex">
        <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold tracking-wider uppercase">
          {achievement.result}
        </span>
      </div>

      {/* Event name */}
      <h3 className="text-lg font-bold text-white leading-snug">
        {achievement.event}
      </h3>

      {/* Description */}
      <p className="text-sm text-zinc-500 leading-relaxed">
        {achievement.description}
      </p>
    </article>
  );
}
