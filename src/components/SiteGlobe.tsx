"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { HeroGlobe } from "./HeroGlobe";
import type { Portfolio } from "@/types/portfolio";

/**
 * Site-wide animated background globe.
 *
 * The layer is fixed, so as the page scrolls the globe stays behind every
 * section. Its horizontal path uses viewport units to roam the full width,
 * the vertical cycle runs at a different speed, and a third cycle scales it
 * up and down. Opacity eases back after the hero so section content stays
 * comfortable to read.
 */
export function SiteGlobe({
  projects,
  skills,
}: {
  projects: Portfolio["projects"]["items"];
  skills: Portfolio["skills"]["categories"];
}) {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 500, 1100], [0.92, 0.6, 0.42]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[1] overflow-hidden"
    >
      <motion.div style={{ opacity }} className="absolute inset-0">
        <div className="flex h-full w-full items-center justify-center">
          <motion.div
            className="aspect-square w-[min(400px,112vw)] sm:w-[min(520px,92vw)] lg:w-[min(600px,58vw)]"
            animate={{
              x: ["-26vw", "20vw", "-8vw", "24vw", "-26vw"],
              rotate: [-3, 2, -1.5, 2.5, -3],
            }}
            transition={{
              duration: 32,
              repeat: Infinity,
              ease: "easeInOut",
              times: [0, 0.24, 0.5, 0.76, 1],
            }}
          >
            <motion.div
              className="h-full w-full"
              animate={{ y: ["-9vh", "11vh", "-5vh", "10vh", "-9vh"] }}
              transition={{
                duration: 23,
                repeat: Infinity,
                ease: "easeInOut",
                times: [0, 0.27, 0.52, 0.78, 1],
              }}
            >
              <motion.div
                className="h-full w-full"
                animate={{ scale: [0.82, 1.1, 0.88, 1.06, 0.82] }}
                transition={{
                  duration: 27,
                  repeat: Infinity,
                  ease: "easeInOut",
                  times: [0, 0.25, 0.5, 0.75, 1],
                }}
              >
                <HeroGlobe projects={projects} categories={skills} />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
