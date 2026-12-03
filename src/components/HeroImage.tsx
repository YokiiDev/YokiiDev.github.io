import { useEffect, useRef, useState, type SyntheticEvent } from "react";

import { heroImage } from "../data/heroImage";

/** Same breakpoint as the two-column layout, and as the preloads in index.html. */
const DESKTOP_QUERY = "(min-width: 801px)";

const layer =
  "absolute inset-0 h-full w-full object-cover object-[50%_58%] transition-opacity duration-500 ease-out motion-reduce:transition-none";

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const media = window.matchMedia(query);
    const onChange = () => setMatches(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

/**
 * Desktop only: on small screens nothing is rendered, so the photo is not
 * downloaded at all.
 */
export function HeroImage() {
  return useMediaQuery(DESKTOP_QUERY) ? <ProgressiveImage /> : null;
}

/**
 * Progressive photo: an inlined blurred placeholder shows at once, then the
 * small 480px version, then the full-quality one picked from srcset. Every
 * layer is absolutely positioned with object-cover inside a box of fixed
 * proportions, and stays hidden until decoded, so the photo can never appear
 * stretched.
 */
function ProgressiveImage() {
  const [previewReady, setPreviewReady] = useState(false);
  const [fullReady, setFullReady] = useState(false);
  const previewRef = useRef<HTMLImageElement>(null);
  const fullRef = useRef<HTMLImageElement>(null);

  const reveal =
    (setReady: (ready: boolean) => void) =>
    (event: SyntheticEvent<HTMLImageElement>) => {
      event.currentTarget
        .decode()
        .catch(() => {})
        .finally(() => setReady(true));
    };

  // Images already in the cache can finish before React attaches onLoad.
  useEffect(() => {
    if (previewRef.current?.complete && previewRef.current.naturalWidth) {
      setPreviewReady(true);
    }
    if (fullRef.current?.complete && fullRef.current.naturalWidth) {
      setFullReady(true);
    }
  }, []);

  return (
    // Always 9:10. The width is capped so the height never exceeds
    // clamp(360px, 75svh, 640px): 0.9 = 9 / 10.
    <div className="relative hidden aspect-[9/10] w-full max-w-[calc(clamp(360px,75svh,640px)_*_0.9)] justify-self-end overflow-hidden rounded-[22px] border border-white/15 bg-[#262422] min-[801px]:block">
      <img
        src={heroImage.placeholder}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover object-[50%_58%] blur-xl"
      />

      <img
        ref={previewRef}
        src={heroImage.preview}
        alt=""
        aria-hidden="true"
        decoding="async"
        onLoad={reveal(setPreviewReady)}
        className={`${layer} ${previewReady && !fullReady ? "opacity-100" : "opacity-0"}`}
      />

      <img
        ref={fullRef}
        srcSet={heroImage.srcSet}
        sizes={heroImage.sizes}
        src={heroImage.preview}
        alt={heroImage.alt}
        width={heroImage.width}
        height={heroImage.height}
        decoding="async"
        fetchPriority="high"
        onLoad={reveal(setFullReady)}
        className={`${layer} ${fullReady ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
