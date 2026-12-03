import {
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Calendar, Clock, TrendingUp, Trophy, Zap } from "lucide-react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SplitText from "./SplitText";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    number: "01",
    title: "Daily Time Limit",
    icon: Clock,
    description:
      'Set a hard cap on the apps that eat your day. Once you hit your limit, Lume steps in — no more "just five more minutes".',
    image: "./images/feature/first.png",
  },

  {
    number: "02",
    title: "Scheduling",
    icon: Calendar,
    description:
      "Plan your focus windows in advance. Lume automatically locks distractions during the hours you tell it matter most.",
    image: "./images/feature/second.png",
  },

  {
    number: "03",
    title: "Quick Session",
    icon: Zap,
    description:
      "Need to lock in right now? Start a focus session in one tap — no setup, no scrolling through settings, just instant quiet.",
    image: "./images/feature/third.png",
  },

  {
    number: "04",
    title: "Habit Tracker",
    icon: TrendingUp,
    description:
      'Set a hard cap on the apps that eat your day. Once you hit your limit, Lume steps in — no more "just five more minutes".',
    image: "./images/feature/4th.png",
  },

  {
    number: "05",
    title: "Challenges",
    icon: Trophy,
    description:
      "Build consistency with daily and weekly focus challenges that turn staying off your phone into something you actually want to do.",
    image: "./images/feature/five.png",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef(null);

  const imageRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageBgRef = useRef(null);

  const [activeIndex, setActiveIndex] =
    useState(0);



  /* ============================================================
     MAIN PINNED FEATURE SCROLL
  ============================================================ */

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia(sectionRef);

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
      },
      () => {
        const total = FEATURES.length;

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 72px",
          end: `+=${total * 850}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const progress = self.progress;

            /* ACTIVE ITEM */
            const index = Math.min(
              total - 1,
              Math.floor(progress * total)
            );

            setActiveIndex((current) => {
              if (current === index) {
                return current;
              }
              return index;
            });
          },
        });

        ScrollTrigger.refresh();
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  /* ============================================================
     IMAGE CHANGE ANIMATION
  ============================================================ */

  useLayoutEffect(() => {
    if (!imageRef.current) return;

    const image = imageRef.current;
    const wrapper = imageWrapRef.current;
    const background = imageBgRef.current;

    gsap.killTweensOf(image);
    gsap.killTweensOf(wrapper);
    gsap.killTweensOf(background);

    /*
      Each feature enters differently.
    */

    const animations = [
      {
        x: -120,
        y: 100,
        rotate: -7,
        scale: 0.9,

        bgX: 20,
        bgY: -8,
      },

      {
        x: 130,
        y: 40,
        rotate: 7,
        scale: 0.92,

        bgX: -20,
        bgY: 8,
      },

      {
        x: 0,
        y: 130,
        rotate: -4,
        scale: 0.88,

        bgX: 0,
        bgY: -15,
      },

      {
        x: -130,
        y: 30,
        rotate: 6,
        scale: 0.92,

        bgX: 20,
        bgY: 10,
      },

      {
        x: 120,
        y: 100,
        rotate: -6,
        scale: 0.9,

        bgX: -20,
        bgY: -10,
      },
    ];

    const config =
      animations[activeIndex] ||
      animations[0];

    /* ================================
       PHONE INITIAL POSITION
    ================================= */

    gsap.set(image, {
      x: config.x,
      y: config.y,

      rotate: config.rotate,

      scale: config.scale,

      opacity: 0,

      transformOrigin: "center bottom",
    });

    /* ================================
       WRAPPER SMALL 3D TILT
    ================================= */

    gsap.set(wrapper, {
      rotateY:
        activeIndex % 2 === 0
          ? -5
          : 5,

      rotateX: 3,

      transformPerspective: 1200,
    });

    /* ================================
       BACKGROUND INITIAL POSITION
    ================================= */

    gsap.set(background, {
      x: config.bgX,
      y: config.bgY,

      scale: 0.98,
    });

    /* ================================
       IMAGE ENTER
    ================================= */

    gsap.to(image, {
      x: 0,
      y: 0,

      rotate: 0,

      scale: 1,

      opacity: 1,

      duration: 1,

      ease: "power3.out",

      overwrite: true,
    });

    /* ================================
       WRAPPER RETURN
    ================================= */

    gsap.to(wrapper, {
      rotateX: 0,
      rotateY: 0,

      duration: 1.1,

      ease: "power3.out",

      overwrite: true,
    });

    /* ================================
       PURPLE BACKGROUND PARALLAX
    ================================= */

    gsap.to(background, {
      x: 0,
      y: 0,

      scale: 1,

      duration: 1.15,

      ease: "power3.out",

      overwrite: true,
    });
  }, [activeIndex]);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="
        relative
        w-full
        bg-white
        text-black
      "
    >
        <div
          className="
            relative
            flex
            h-auto
            w-full
            items-center
            justify-center
            overflow-hidden
            bg-white
            pt-20
            pb-12
            sm:pt-24
            sm:pb-14
            md:h-[100svh]
            md:min-h-[560px]
            md:pb-3
            md:pt-14
            lg:pb-4
            lg:pt-12
          "
        >
          <div
            className="
              mx-auto
              flex
              flex-col
              justify-start
              items-center
              h-full
              w-full
              max-w-[1400px]
              gap-0
              px-5
              sm:px-8
              md:grid
              md:h-full
              md:grid-cols-[0.9fr_1.1fr]
              md:grid-rows-[auto_auto]
              md:items-stretch
              md:content-start
              md:gap-x-8
              md:gap-y-4
              md:px-12
              lg:gap-x-12
              lg:gap-y-5
              lg:px-16
            "
          >
            {/* ==================================================
                DESKTOP PINNED INTRO (>=md)
            ================================================== */}
            <div
              className="
                hidden
                md:grid
                md:col-span-2
                md:grid-cols-[0.22fr_1.05fr_0.85fr]
                md:items-start
                md:gap-8
                lg:gap-12
              "
            >
              <div className="shrink-0">
                <span
                  className="
                    inline-flex
                    w-fit
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#7c3aed]
                    px-5
                    py-1.5
                    text-[11.5px]
                    font-medium
                    text-[#111118]
                  "
                >
                  Features
                </span>
              </div>

              <h2
                className="
                  max-w-[560px]
                  text-[clamp(28px,2.7vw,42px)]
                  font-semibold
                  leading-[1.06]
                  tracking-[-0.03em]
                  text-[#111118]
                  lg:max-w-[600px]
                "
              >
                A smarter toolkit for
                <br />
                staying{" "}
                <span className="features-focus-text">
                  <SplitText
                    text="focused."
                    charClassName="text-[#7c3aed]"
                  />
                </span>
              </h2>

              <p
                className="
                  max-w-[390px]
                  text-[14px]
                  leading-[1.4]
                  text-black/50
                  lg:text-[15px]
                "
              >
                Lume combines smart software with a physical NFC card to make
                distraction harder, focus easier, and better habits more
                intentional.
              </p>
            </div>

            {/* ==================================================
                MOBILE PINNED INTRO (<md)
            ================================================== */}
            <div className="order-1 flex w-full max-w-[540px] flex-col items-start md:hidden">
              <span
                className="
                  inline-flex
                  w-fit
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#7c3aed]
                  px-4
                  py-1
                  text-[11.5px]
                  font-medium
                  text-[#111118]
                "
              >
                Features
              </span>

              <h2
                className="
                  mt-3.5
                  text-[33px]
                  font-semibold
                  leading-[1.08]
                  tracking-[-0.03em]
                  text-[#111118]
                  sm:text-[38px]
                  max-[380px]:text-[29px]
                  max-[340px]:text-[26px]
                "
              >
                A smarter toolkit for
                <br />
                staying{" "}
                <span className="features-focus-text">
                  <SplitText
                    text="focused."
                    charClassName="text-[#7c3aed]"
                  />
                </span>
              </h2>

              <p
                className="
                  mt-3
                  text-[13.5px]
                  leading-[1.48]
                  text-[#5c5c6b]
                  sm:text-[14.5px]
                  max-[380px]:text-[13px]
                "
              >
                Lume combines smart software with a physical NFC card to make
                distraction harder, focus easier, and better habits more
                intentional.
              </p>
            </div>

            {/* ==================================================
                MOBILE ACTIVE FEATURE CONTROLLER (<md)
            ================================================== */}
            <div className="order-2 mt-6 flex w-full max-w-[540px] flex-col items-center text-center md:hidden">
              {/* STEP PILLS */}
              <div className="mb-5 flex w-full items-center justify-center gap-1.5 sm:gap-2.5">
                {FEATURES.map((feat, idx) => {
                  const isCur = activeIndex === idx;
                  return (
                    <button
                      key={feat.number}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`
                        flex items-center justify-center gap-1.5 rounded-full py-1.5 text-[12px] font-semibold whitespace-nowrap shrink-0 transition-all duration-300
                        max-[360px]:py-1 max-[360px]:text-[10.5px]
                        ${
                          isCur
                            ? "bg-gradient-to-r from-[#7e2ef7] to-[#6823e8] px-4 max-[360px]:px-2.5 text-white shadow-[0_6px_18px_rgba(124,58,237,0.34)]"
                            : "bg-[#f1f1f5] px-3 max-[360px]:px-2 text-[#3f3f4a] hover:bg-[#e5e5ec]"
                        }
                      `}
                    >
                      <span>{feat.number}</span>
                      {isCur && (
                        <span className="text-[12px] max-[360px]:text-[10.5px]">
                          {feat.title}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* ACTIVE TITLE & DESCRIPTION */}
              <div className="w-full max-w-[380px] sm:max-w-md px-1">
                <div className="flex items-center justify-center gap-2.5">
                  {(() => {
                    const ActiveIcon = FEATURES[activeIndex].icon;
                    return (
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-[#efe6ff] text-[#7c3aed]">
                        <ActiveIcon size={17} strokeWidth={2} />
                      </span>
                    );
                  })()}
                  <h3 className="text-[22px] sm:text-2xl font-bold text-[#111118] tracking-[-0.025em]">
                    {FEATURES[activeIndex].title}
                  </h3>
                </div>
                <p className="mt-2.5 text-[13.5px] sm:text-[14.5px] text-[#5c5c6b] leading-[1.48]">
                  {FEATURES[activeIndex].description}
                </p>
              </div>
            </div>

            {/* ==================================================
                DESKTOP FEATURE LIST (>=md)
            ================================================== */}

            <div
              className="
                hidden
                md:flex
                order-1
                flex-col
                justify-start
                h-full
                min-h-0
                max-h-full
                md:pl-4
                lg:pl-6
              "
            >
              <div className="flex flex-col gap-y-3 lg:gap-y-3.5 xl:gap-y-6">
                {FEATURES.map(
                  (feature, index) => {
                    const isActive =
                      activeIndex === index;

                    return (
                      <div
                        key={feature.number}
                        className="
                          relative
                          flex
                          min-h-[38px]
                          lg:min-h-[42px]
                          xl:min-h-[46px]
                          items-center
                          gap-8
                          lg:gap-9
                        "
                      >
                        {/* ACTIVE BAR */}

                        <div
                          className="
                            relative
                            flex
                            h-[38px]
                            lg:h-[42px]
                            xl:h-[46px]
                            w-[4px]
                            lg:w-[5px]
                            shrink-0
                          "
                        >
                          {isActive && (
                            <div
                              className="
                                absolute
                                inset-0
                                bg-gradient-to-b
                                from-[#9747ff]
                                to-[#7437ff]
                              "
                            />
                          )}
                        </div>

                        {/* NUMBER */}

                        <span
                          className={`
                            mt-0.5
                            w-5
                            lg:w-6
                            shrink-0
                            text-[11px]
                            lg:text-[12px]
                            transition-colors
                            duration-300
                            ${
                              isActive
                                ? "text-[#7c3aed]"
                                : "text-[#b9b9c4]"
                            }
                          `}
                        >
                          {feature.number}
                        </span>

                        {/* TEXT */}

                        <div>
                          <h3
                            className={`
                              text-[15px]
                              lg:text-[17px]
                              xl:text-[18px]
                              font-semibold
                              leading-tight
                              transition-colors
                              duration-300
                              ${
                                isActive
                                  ? "text-black"
                                  : "text-[#b8b8b8]"
                              }
                            `}
                          >
                            {feature.title}
                          </h3>

                          <p
                            className={`
                              mt-0.5
                              lg:mt-1
                              max-w-[440px]
                              text-[11px]
                              lg:text-[12px]
                              xl:text-[12px]
                              leading-[1.4]
                              lg:leading-[1.45]
                              transition-colors
                              duration-300
                              ${
                                isActive
                                  ? "text-[#85859a]"
                                  : "text-[#d0d0d8]"
                              }
                            `}
                          >
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            {/* ==================================================
                PHONE IMAGE & PURPLE BACKGROUND
            ================================================== */}

            <div
              className="
                order-3
                md:order-2

                relative

                mt-6
                flex
                w-full
                max-w-[540px]
                h-[260px]

                items-center
                justify-center

                [perspective:1200px]

                sm:h-[310px]
                md:mt-0
                md:flex-1
                md:h-[min(60vh,520px)]
                lg:h-[min(60vh,540px)]
                md:max-h-full
                md:max-w-none
              "
            >
              {/* PURPLE BACKGROUND */}

              <div
                ref={imageBgRef}
                className="
                  absolute
                  inset-0
                  m-auto
                  h-full
                  w-full
                  overflow-hidden
                  rounded-[24px]
                  md:rounded-[28px]
                  bg-gradient-to-br
                  from-[#e2d7ff]
                  via-[#d5c5ff]
                  to-[#c5b2ff]
                  shadow-[0_24px_48px_-8px_rgba(139,92,246,0.28)]
                  md:shadow-lg
                  md:shadow-purple-500/10
                  will-change-transform
                "
              />

              {/* PHONE AREA */}

              <div
                ref={imageWrapRef}
                className="
                  relative
                  z-10
                  flex
                  h-full
                  w-full
                  items-start
                  justify-center
                  overflow-hidden
                  px-5
                  pt-3
                  pb-0
                  rounded-[24px]
                  md:items-center
                  md:overflow-visible
                  md:p-8
                  md:rounded-[28px]
                  [transform-style:preserve-3d]
                  will-change-transform
                "
              >
                <img
                  key={`${activeIndex}-${FEATURES[activeIndex].image}`}
                  ref={imageRef}
                  src={
                    FEATURES[activeIndex].image
                  }
                  alt={
                    FEATURES[activeIndex].title
                  }
                  className="
                    h-auto
                    w-[78%]
                    max-w-[275px]
                    origin-top
                    object-contain
                    will-change-[transform,opacity]
                    select-none
                    md:h-auto
                    md:max-h-[98%]
                    md:w-auto
                    md:max-w-[86%]
                    md:origin-bottom
                  "
                  draggable="false"
                />
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
