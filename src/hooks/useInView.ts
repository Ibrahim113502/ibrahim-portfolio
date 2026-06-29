import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

/**
 * useInView — triggers when an element enters the viewport.
 *
 * Customise:
 *   threshold  — 0–1, how much of the element must be visible (default 0.15)
 *   rootMargin — CSS-style margin around the root (default "-50px")
 *   once       — only fire once, then disconnect (default true)
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
) {
  const { threshold = 0.15, rootMargin = "-50px", once = true } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}

/**
 * useStaggerChildren — returns a CSS custom property string that you can
 * spread onto a container so each child can read --index for stagger delays.
 *
 * Usage:
 *   const stagger = useStaggerChildren(items.length, 80);
 *   <ul style={stagger.container}>
 *     {items.map((item, i) => (
 *       <li key={i} style={stagger.child(i)}>…</li>
 *     ))}
 *   </ul>
 */
export function useStaggerChildren(count: number, delayMs = 80) {
  return {
    container: { "--stagger-count": count } as React.CSSProperties,
    child: (i: number) =>
      ({ "--index": i, animationDelay: `${i * delayMs}ms` } as React.CSSProperties),
  };
}
