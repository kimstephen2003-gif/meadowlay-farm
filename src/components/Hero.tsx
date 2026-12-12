import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { fadeUp } from "../lib/motion";

const HERO_STATS = [
  { value: "1,200", label: "Heritage hens" },
  { value: "22", label: "Acres of pasture" },
  { value: "24 hr", label: "Nest to doorstep" },
];

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const replayTimeout = useRef<number | null>(null);
  const reduce = useReducedMotion();
  const [copyIn, setCopyIn] = useState(() => Boolean(reduce));

  useEffect(() => {
    if (reduce) return;
    const fallback = window.setTimeout(() => setCopyIn(true), 2600);
    return () => window.clearTimeout(fallback);
  }, [reduce]);

  useEffect(() => {
    return () => {
      if (replayTimeout.current !== null) {
        window.clearTimeout(replayTimeout.current);
      }
    };
  }, []);

  const handleTimeUpdate = () => {
    if (copyIn) return;
    const video = videoRef.current;
    if (!video || !video.duration) return;
    if (video.currentTime / video.duration > 0.18) setCopyIn(true);
  };

  const handleEnded = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    replayTimeout.current = window.setTimeout(() => {
      video.currentTime = 0;
      void video.play();
    }, 2500);
  };

  const initial = reduce ? false : "hidden";

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-16 pt-10 sm:px-8 lg:min-h-[calc(100svh-5rem)] lg:grid-cols-[1.04fr_0.96fr] lg:gap-4 lg:px-12 lg:pb-20 lg:pt-12">
        <div className="relative z-10 max-w-[36rem]">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial={initial}
            animate={copyIn ? "show" : "hidden"}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-terracotta/70" aria-hidden="true" />
            <span className="eyebrow text-ink/50">
              Pasture-raised · Est. 2016
            </span>
          </motion.div>

          <h1 className="mt-5 font-display text-[clamp(2.85rem,6.1vw,5.15rem)] font-light leading-[0.94] tracking-[-0.035em] text-ink">
            <motion.span
              custom={1}
              variants={fadeUp}
              initial={initial}
              animate={copyIn ? "show" : "hidden"}
              className="block"
            >
              Pasture-raised
            </motion.span>
            <motion.span
              custom={2}
              variants={fadeUp}
              initial={initial}
              animate={copyIn ? "show" : "hidden"}
              className="block"
            >
              eggs, gathered
            </motion.span>
            <motion.span
              custom={3}
              variants={fadeUp}
              initial={initial}
              animate={copyIn ? "show" : "hidden"}
              className="block"
            >
              at{" "}
              <em className="font-normal italic text-terracotta">
                first light.
              </em>
            </motion.span>
          </h1>

          <motion.p
            custom={4}
            variants={fadeUp}
            initial={initial}
            animate={copyIn ? "show" : "hidden"}
            className="mt-7 max-w-[29rem] text-[0.98rem] leading-relaxed text-ink/60 sm:text-base"
          >
            Heritage hens on rotated paddocks, deep amber yolks and shells that
            hold their own. Gathered before breakfast and delivered within
            twenty-four hours of the nest.
          </motion.p>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial={initial}
            animate={copyIn ? "show" : "hidden"}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#farmstand"
              className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full bg-ink px-6 text-[0.8rem] font-medium tracking-[0.01em] text-cream transition-colors hover:bg-terracotta"
            >
              Shop the farmstand
              <ArrowRight
                size={16}
                strokeWidth={1.6}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#flock"
              className="inline-flex h-12 items-center justify-center rounded-full border border-ink/20 px-6 text-[0.8rem] font-medium text-ink/80 transition-colors hover:border-ink hover:text-ink"
            >
              Meet the flock
            </a>
          </motion.div>

          <motion.dl
            custom={6}
            variants={fadeUp}
            initial={initial}
            animate={copyIn ? "show" : "hidden"}
            className="mt-12 grid max-w-[27rem] grid-cols-3 gap-4 border-t border-stone pt-6"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-[1.45rem] leading-none tracking-[-0.02em] text-ink">
                  {stat.value}
                </dd>
                <p className="mt-2 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-ink/45">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute inset-x-8 inset-y-6 -z-10 rounded-[50%] bg-sand/90 blur-3xl"
          />
          <div className="relative mx-auto w-full max-w-[34rem]">
            <motion.div
              initial={reduce ? undefined : { opacity: 0, scale: 0.97 }}
              animate={reduce ? undefined : { opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <video
                ref={videoRef}
                src={`${import.meta.env.BASE_URL}assets/hen-cycle.mp4`}
                autoPlay
                muted
                playsInline
                preload="auto"
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleEnded}
                aria-label="A heritage hen steps off her nest, uncovering a freshly laid egg."
                className="mix-blend-multiply h-auto w-full select-none"
              />
            </motion.div>
          </div>

          <div className="mx-auto mt-1 flex w-full max-w-[34rem] items-center justify-between px-1 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-ink/40">
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-1 w-1 rounded-full bg-terracotta/70"
              />
              The morning gather
            </span>
            <span>06:40 AM</span>
          </div>
        </div>
      </div>
    </section>
  );
}
