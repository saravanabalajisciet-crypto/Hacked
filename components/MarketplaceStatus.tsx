import { MARKETPLACE_STATUS, MARKETPLACE_URL } from "@/lib/config";

export default function MarketplaceStatus() {
  const isPending = MARKETPLACE_URL === "REPLACE_WITH_MARKETPLACE_LINK";

  return (
    <section
      className="bg-zinc-950 py-16 border-t border-zinc-900"
      aria-labelledby="marketplace-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
          <div className="flex flex-col gap-1">
            <h2
              id="marketplace-heading"
              className="text-sm font-bold text-white"
            >
              What&apos;s Next?
            </h2>
            <p className="text-sm text-zinc-500">
              {MARKETPLACE_STATUS}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full bg-amber-400"
              aria-hidden="true"
            />
            <span className="text-xs text-amber-400 font-medium">
              In Progress
            </span>
          </div>

          {!isPending && (
            <a
              href={MARKETPLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-400 hover:text-white underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 rounded"
            >
              View on Marketplace
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
