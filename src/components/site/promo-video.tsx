import { watchPhoto } from "@/lib/images";

const poster = watchPhoto("campaign", "", 1792, 1008);

function mediaUrl(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.trim()) return undefined;
  const url = value.trim();
  if (/^\/(?![/\\])/.test(url)) return url;

  try {
    return new URL(url).protocol === "https:" ? url : undefined;
  } catch {
    return undefined;
  }
}

export function PromoVideo() {
  const video = mediaUrl(import.meta.env["VITE_PROMO_VIDEO_URL"]);
  const captions = mediaUrl(import.meta.env["VITE_PROMO_CAPTIONS_URL"]);
  if (!video) return null;

  return (
    <section aria-labelledby="promo-heading" className="bg-ink text-ink-foreground">
      <div className="container-site py-16 md:py-24">
        <h2 id="promo-heading" className="display mb-8 text-4xl md:text-6xl">
          AUREN in motion
        </h2>
        <video
          aria-labelledby="promo-heading"
          src={video}
          poster={poster.src}
          controls
          playsInline
          preload="none"
          crossOrigin={
            captions && (video.startsWith("https:") || captions.startsWith("https:"))
              ? "anonymous"
              : undefined
          }
          className="aspect-video w-full bg-ink object-contain"
        >
          {captions ? (
            <track kind="captions" src={captions} srcLang="en" label="English" default />
          ) : null}
        </video>
      </div>
    </section>
  );
}
