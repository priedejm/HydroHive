import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionReveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      timer = setTimeout(() => setVisible(true), delay);
    };
    // Never leave content hidden: no IntersectionObserver (old Safari), or the
    // observer never fires (e.g. a very tall section or a busy iOS tab), means
    // we reveal anyway.
    if (typeof IntersectionObserver === "undefined") {
      show();
      return () => clearTimeout(timer);
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          show();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    const failsafe = setTimeout(() => setVisible(true), 4000 + delay);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      clearTimeout(failsafe);
    };
  }, [delay]);

  const Comp = Tag as "div";
  return (
    <Comp ref={ref as never} className={cn("reveal-init", visible && "reveal-in", className)}>
      {children}
    </Comp>
  );
}
