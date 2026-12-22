import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function Reveal({
  as = "div",
  children,
  className,
  delay = 0,
  y = 28,
  hover = false,
  ...rest
}) {
  const reduce = useReducedMotion();
  const [forceVisible, setForceVisible] = useState(false);
  const Tag = motion[as] || motion.div;

  useEffect(() => {
    if (reduce) return undefined;
    const timer = window.setTimeout(() => setForceVisible(true), 1600);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  if (reduce) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      animate={forceVisible ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true, amount: 0.18, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hover ? { y: -6, transition: { duration: 0.18 } } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}
