import { useEffect } from "react";

import {
  linkClass,
  paragraphClass,
  SplitLayout,
  Title,
} from "../components/SplitLayout";

export default function NotFound() {
  useEffect(() => {
    const previous = document.title;
    document.title = "404 ~ Yokii";
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <SplitLayout>
      <p className="mb-3 text-sm uppercase tracking-[3px] text-[#77716a]">
        Error 404
      </p>

      <Title>Lost in Rouen.</Title>

      <p className={paragraphClass}>
        The page{" "}
        <code className="break-all rounded bg-[#262422] px-1.5 py-0.5 text-[0.95em] text-[#eeeae4]">
          {window.location.pathname}
        </code>{" "}
        doesn't exist, or it moved somewhere else.
      </p>

      <p className={paragraphClass}>
        Head back to the{" "}
        <a href="/" className={linkClass}>
          home page
        </a>{" "}
        or{" "}
        <a href="mailto:hello@yokii.dev" className={linkClass}>
          send me an email
        </a>{" "}
        if you think something is broken.
      </p>
    </SplitLayout>
  );
}
