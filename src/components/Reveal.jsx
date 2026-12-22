import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

export default function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  y = 56,
  hover = false,
  ...rest
}) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [forceVisible, setForceVisible] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 94%", "start 62%"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const translateY = useTransform(scrollYProgress, [0, 1], [y, 0]);
  const Tag = motion[as] || motion.div;
  const Plain = as;

  useEffect(() => {
    if (reduce) return undefined;
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) {
      setForceVisible(true);
      return undefined;
    }

    let timer;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          timer = window.setTimeout(() => setForceVisible(true), 700);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [reduce]);

  if (reduce) {
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }

  return (
    <Tag
      ref={ref}
      className={className}
      style={forceVisible ? { opacity: 1, y: 0 } : { opacity, y: translateY }}
      transition={{ duration: 0.35, delay }}
      whileHover={hover ? { y: -8, transition: { duration: 0.18 } } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
