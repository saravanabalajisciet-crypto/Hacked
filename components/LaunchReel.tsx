import { images } from "@/lib/images";

export default function LaunchReel() {
  return (
    <section
      className="bg-zinc-950 py-24 sm:py-32 border-t border-zinc-900"
      aria-labelledby="reel-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col items-center gap-4 text-center mb-12">
          <div className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
            Launch Reel
          </div>
          <h2
            id="reel-heading"
            className="text-3xl sm:text-4xl font-black text-white"
          >
            Watch the Build.
          </h2>
          <p className="text-zinc-500 text-base max-w-md">
            The story of 21 hackathons — in motion.
          </p>
        </div>

        {/* Video / Poster */}
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/60">
          {/* Video tag with poster fallback */}
          <video
            className="w-full h-full object-cover"
            poster={images.launchVideoPoster}
            controls
            preload="none"
            aria-label="HACKED V1 launch reel"
          >
            <source src={images.launchVideo} type="video/mp4" />
            Your browser does not support video playback.
          </video>

          {/* Poster placeholder — visible until you add video & poster */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-zinc-900 pointer-events-none">
            <div className="w-20 h-20 rounded-full bg-zinc-800 flex items-center justify-center" aria-hidden="true">
              <svg
                className="w-8 h-8 text-zinc-500"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <p className="text-zinc-500 text-sm font-medium">
              Launch Reel Placeholder
            </p>
            <p className="text-zinc-600 text-xs text-center max-w-xs px-4">
              Add your video to{" "}
              <code className="text-zinc-500">/public/videos/hacked-launch.mp4</code>
              {" "}and a poster to{" "}
              <code className="text-zinc-500">/public/images/launch-poster.png</code>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
