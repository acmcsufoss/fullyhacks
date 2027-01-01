import { useEffect, useRef, useState, type RefObject } from "react";

const ABOVE_OR_INSIDE = Node.DOCUMENT_POSITION_PRECEDING | Node.DOCUMENT_POSITION_CONTAINED_BY;

export function useSeenOnce<T extends Element>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    // the element is not in its final place until the images above and inside it have loaded
    const pending = new Set(
      [...document.images].filter(
        (image) =>
          !image.complete &&
          image.loading !== "lazy" &&
          element.compareDocumentPosition(image) & ABOVE_OR_INSIDE,
      ),
    );
    const settle = (event: Event) => {
      pending.delete(event.target as HTMLImageElement);
      if (pending.size === 0) observer.observe(element);
    };
    pending.forEach((image) => {
      image.addEventListener("load", settle, { once: true });
      image.addEventListener("error", settle, { once: true });
    });
    if (pending.size === 0) observer.observe(element);

    return () => {
      observer.disconnect();
      pending.forEach((image) => {
        image.removeEventListener("load", settle);
        image.removeEventListener("error", settle);
      });
    };
  }, []);

  return [ref, seen];
}
