import type { ReactNode } from "react";

import { HeroImage } from "./HeroImage";

export const linkClass =
  "text-[#aaa49a] underline underline-offset-4 transition-colors duration-200 hover:text-white";

export const paragraphClass =
  "mb-[25px] text-base leading-[1.8] text-[#d2cec7] min-[481px]:text-[1.1rem] min-[481px]:leading-[1.9]";

/**
 * Content column on the left, photo on the right, sized to fit one screen on
 * desktop. On small screens the content stacks and the photo is hidden.
 */
export function SplitLayout({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto grid max-w-[1500px] grid-cols-1 gap-10 px-5 py-10 min-[481px]:px-[7%] min-[481px]:py-[55px] min-[801px]:min-h-svh min-[801px]:grid-cols-[minmax(0,680px)_minmax(320px,1fr)] min-[801px]:items-center min-[801px]:gap-[clamp(32px,4vw,72px)] min-[801px]:px-[5%] min-[801px]:py-[clamp(24px,5vh,56px)]">
      <div className="flex min-w-0 flex-col">{children}</div>

      <HeroImage />
    </main>
  );
}

export function Title({ children }: { children: ReactNode }) {
  return (
    <h1 className="mb-5 text-[clamp(2.6rem,9vw,3rem)] font-normal leading-[1.1] tracking-[-2px] min-[801px]:mb-[30px] min-[801px]:text-[clamp(3rem,5vw,4.5rem)]">
      {children}
    </h1>
  );
}
