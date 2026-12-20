
"use client";

import { useEffect } from "react";
import { motion, useAnimationControls } from "motion/react";
import { usePathname } from "next/navigation";

export default function PageTransition({ children }) {
  const pathname = usePathname();
  const controls = useAnimationControls();

  useEffect(() => {
    controls.set({
      opacity: 0,
      y: 15,
    });

    controls.start({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    });
  }, [pathname, controls]);

  return (
    <motion.div
      animate={controls}
      className="w-full"
    >
      {children}
    </motion.div>
  );
}
