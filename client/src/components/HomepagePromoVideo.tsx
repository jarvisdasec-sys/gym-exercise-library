import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const VIDEO_SRC = "/videos/btb-homepage-loop.mp4";
const POSTER_SRC = "/videos/btb-homepage-poster.jpg";

export function HomepagePromoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  function playVideo(video: HTMLVideoElement) {
    video.muted = true;
    if (!video.hasAttribute("src")) video.src = VIDEO_SRC;
    void video.play().catch(() => {
      // Some browsers block autoplay even for muted video. The play button
      // remains available, and the poster shows before playback starts.
    });
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReady(true);

    if (!reducedMotion.matches) playVideo(video);

    const pauseForReducedMotion = (event: MediaQueryListEvent) => {
      if (!event.matches) return;
      video.pause();
      video.removeAttribute("src");
      video.load();
      setPlaying(false);
    };
    reducedMotion.addEventListener("change", pauseForReducedMotion);
    return () => {
      reducedMotion.removeEventListener("change", pauseForReducedMotion);
      video.pause();
    };
  }, []);

  return (
    <section
      className="growth-section"
      aria-labelledby="homepage-promo-title"
      id="btb-homepage-video"
    >
      <div className="growth-wrap">
        <div className="mx-auto max-w-4xl">
          <p className="growth-kicker">BTB IN 28 SECONDS</p>
          <h2 id="homepage-promo-title">See what BTB offers.</h2>
          <p id="homepage-promo-description" className="growth-fine">
            A silent tour of the free 7-day plan, exercise guides, workouts and
            recovery, meal planning tools, fitness education, and the BTB iOS
            app.
          </p>
          <div className="mt-4 overflow-hidden border border-white/15 bg-black">
            <video
              ref={videoRef}
              width={1280}
              height={720}
              poster={POSTER_SRC}
              className="block aspect-video h-auto w-full object-contain"
              aria-label="BTB Fitness & Health video overview"
              aria-describedby="homepage-promo-description"
              muted
              loop
              playsInline
              preload="none"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => {
                setPlaying(false);
                setFailed(true);
              }}
            />
            {ready && !failed && (
              <div className="flex justify-end border-t border-white/15 px-3 py-1">
                <button
                  type="button"
                  className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold text-lime hover:text-white focus-visible:outline-2 focus-visible:outline-lime"
                  onClick={() => {
                    const video = videoRef.current;
                    if (!video) return;
                    if (video.paused) playVideo(video);
                    else video.pause();
                  }}
                >
                  {playing ? (
                    <Pause size={16} aria-hidden="true" />
                  ) : (
                    <Play size={16} aria-hidden="true" />
                  )}
                  {playing ? "Pause video" : "Play video"}
                </button>
              </div>
            )}
            {failed && (
              <p role="status" className="px-4 py-3 text-sm text-white/70">
                The overview video couldn’t play.{" "}
                <a href={VIDEO_SRC} className="text-lime underline">
                  Open the MP4
                </a>
                .
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
