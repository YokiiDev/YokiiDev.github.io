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
      <section className="max-w-[650px]">
        <Title>Nothing here</Title>

        <p className={paragraphClass}>
          That's a shame.{" "}
          <a href="/" className={linkClass}>
            Back home
          </a>
          ?
        </p>
      </section>
    </SplitLayout>
  );
}
