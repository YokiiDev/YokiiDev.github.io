import { useEffect, useRef, useState, type SyntheticEvent } from "react";

import { heroImage } from "../data/heroImage";

const layer =
  "absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-out motion-reduce:transition-none";

/**
 * Progressive photo: an inlined blurred placeholder shows at once, then the
 * small 480px version, then the full-quality one picked from srcset. Every
 * layer is absolutely positioned with object-cover inside a box of fixed size,
 * and stays hidden until decoded, so the photo can never appear stretched.
 */
export function HeroImage() {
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
    <div className="relative h-[280px] w-full overflow-hidden rounded-[18px] border border-white/15 bg-[#262422] min-[481px]:h-[400px] min-[481px]:rounded-[22px] min-[801px]:h-[calc(100svh_-_2_*_clamp(24px,5vh,56px))] min-[801px]:max-h-[850px] min-[801px]:min-h-[420px]">
      <img
        src={heroImage.placeholder}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover blur-xl"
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
