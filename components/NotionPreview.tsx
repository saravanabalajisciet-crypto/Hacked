import { NOTION_TEMPLATE_URL } from "@/lib/config";

export default function NotionPreview() {
  return (
    <section
      className="bg-zinc-950 py-24 sm:py-32 border-t border-zinc-900"
      aria-labelledby="preview-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center mb-12">
          <div className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            The Template
          </div>
          <h2
            id="preview-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight"
          >
            Everything in
            <br />
            One Workspace.
          </h2>
          <p className="text-zinc-500 text-base max-w-xl leading-relaxed">
            HACKED lives inside Notion — a space that holds your plan, your
            team, your build, and your reflection. All in one place.
          </p>
        </div>

        {/* Same Notion mockup as Hero */}
        <div className="relative w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl shadow-black/60">

          {/* Browser chrome bar */}
          <div className="bg-zinc-800 px-4 py-3 flex items-center gap-3 border-b border-zinc-700">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" aria-hidden="true" />
            </div>
            <div className="flex-1 bg-zinc-700/60 rounded-md px-3 py-1 flex items-center gap-2">
              <svg className="w-3 h-3 text-zinc-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span className="text-zinc-400 text-xs truncate">notion.site / HACKED — Hackathon operating System</span>
            </div>
          </div>

          {/* Notion page content */}
          <div className="bg-white px-8 sm:px-16 py-10 text-left relative">
            {/* Notion top bar */}
            <div className="flex items-center gap-2 mb-8 pb-4 border-b border-zinc-100">
              <div className="w-4 h-4 rounded bg-zinc-200" aria-hidden="true"/>
              <div className="w-4 h-4 rounded bg-zinc-200" aria-hidden="true"/>
              <div className="w-4 h-4 rounded bg-zinc-200" aria-hidden="true"/>
              <div className="flex-1" />
              <div className="w-16 h-3 rounded bg-zinc-100" aria-hidden="true"/>
              <div className="w-20 h-3 rounded bg-zinc-100" aria-hidden="true"/>
            </div>

            {/* Rocket emoji icon */}
            <div className="text-5xl mb-4" aria-hidden="true">🚀</div>

            {/* Title */}
            <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 leading-tight mb-3">
              HACKED - Hackathon operating System
            </h3>

            {/* Author row */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                S
              </div>
              <span className="text-zinc-500 text-sm font-medium">Saravana Balaji</span>
              <span className="text-zinc-300 text-sm">·</span>
              <span className="text-zinc-400 text-xs">From registration to final pitch — one system for your next hackathon</span>
            </div>

            {/* Notion blocks */}
            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-3 bg-zinc-50 rounded-lg px-4 py-3 border border-zinc-100">
                <span className="text-lg mt-0.5" aria-hidden="true">⚡</span>
                <div className="flex flex-col gap-1">
                  <div className="w-48 h-3 bg-zinc-200 rounded" aria-hidden="true"/>
                  <div className="w-64 h-2.5 bg-zinc-100 rounded" aria-hidden="true"/>
                </div>
              </div>
              <div className="border-t border-zinc-100 my-1" aria-hidden="true"/>
              {[
                { emoji: "📋", label: "Hackathon Planning",  w: "w-40" },
                { emoji: "💡", label: "Idea Validation",     w: "w-32" },
                { emoji: "👥", label: "Team Organization",   w: "w-36" },
                { emoji: "🚀", label: "Submission Tracker",  w: "w-44" },
                { emoji: "🎤", label: "Pitch Preparation",   w: "w-36" },
                { emoji: "🪞", label: "Post-Hackathon Reflection", w: "w-52" },
              ].map((row) => (
                <div key={row.label} className="flex items-center gap-3 py-1.5 px-1 rounded hover:bg-zinc-50 transition-colors group">
                  <span className="text-base w-6 text-center" aria-hidden="true">{row.emoji}</span>
                  <span className="text-sm text-zinc-700 font-medium">{row.label}</span>
                  <div className={`${row.w} h-2 bg-zinc-100 rounded ml-2 hidden sm:block`} aria-hidden="true"/>
                  <div className="ml-auto w-12 h-5 rounded-full bg-zinc-100 text-zinc-400 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    Open
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom fade */}
            <div
              className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
              style={{ background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.95))" }}
              aria-hidden="true"
            />
          </div>

          {/* CTA ribbon */}
          <div className="bg-zinc-900 px-6 py-3 flex items-center justify-between">
            <span className="text-zinc-400 text-xs">
              🔒 Full template unlocks after purchase
            </span>
            <a
              href={NOTION_TEMPLATE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-white bg-zinc-700 hover:bg-zinc-600 px-3 py-1.5 rounded-lg transition-colors"
            >
              Preview →
            </a>
          </div>
        </div>

        {/* CTA button */}
        <div className="flex justify-center mt-10">
          <a
            href={NOTION_TEMPLATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-zinc-950 text-sm font-bold rounded-xl hover:bg-zinc-100 transition-all duration-200 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Explore HACKED
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
