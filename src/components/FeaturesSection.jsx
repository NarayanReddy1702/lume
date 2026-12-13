import {
  useEffect,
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
    image: "https://res.cloudinary.com/ddd5on1pw/image/upload/v1796311435/first.png",
  },

  {
    number: "02",
    title: "Scheduling",
    icon: Calendar,
    description:
      "Plan your focus windows in advance. Lume automatically locks distractions during the hours you tell it matter most.",
    image: "https://res.cloudinary.com/ddd5on1pw/image/upload/v1796311436/second.png",
  },

  {
    number: "03",
    title: "Quick Session",
    icon: Zap,
    description:
      "Need to lock in right now? Start a focus session in one tap — no setup, no scrolling through settings, just instant quiet.",
    image: "https://res.cloudinary.com/ddd5on1pw/image/upload/v1796311436/third.png",
  },

  {
    number: "04",
    title: "Habit Tracker",
    icon: TrendingUp,
    description:
      'Set a hard cap on the apps that eat your day. Once you hit your limit, Lume steps in — no more "just five more minutes".',
    image: "https://res.cloudinary.com/ddd5on1pw/image/upload/v1796311433/4th.png",
  },

  {
    number: "05",
    title: "Challenges",
    icon: Trophy,
    description:
      "Build consistency with daily and weekly focus challenges that turn staying off your phone into something you actually want to do.",
    image: "https://res.cloudinary.com/ddd5on1pw/image/upload/v1796311433/five.png",
  },
];

export default function FeaturesSection() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const scrollTriggerRef = useRef(null);

  const imageRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageBgRef = useRef(null);

  const [activeIndex, setActiveIndex] =
    useState(0);

  useEffect(() => {
    FEATURES.forEach((feat) => {
      const img = new Image();
      img.src = feat.image;
    });
  }, []);



  /* ============================================================
     MAIN PINNED FEATURE SCROLL
  ============================================================ */

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia(sectionRef);

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const { isDesktop } = context.conditions;
        const total = FEATURES.length;

        const st = ScrollTrigger.create(
          isDesktop
            ? {
                trigger: sectionRef.current,
                pin: pinRef.current,
                start: "top 72px",
                end: () => `+=${total * 1800}`,
                scrub: 1.6,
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
              }
            : {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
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
              }
        );

        scrollTriggerRef.current = st;
        requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => {
          if (scrollTriggerRef.current === st) {
            scrollTriggerRef.current = null;
          }
        };
      }
    );

    return () => {
      scrollTriggerRef.current = null;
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
    const isMobile =
      typeof window !== "undefined" && window.innerWidth < 768;

    /* ================================
       PHONE INITIAL POSITION
    ================================= */

    gsap.set(image, {
      x: isMobile ? config.x * 0.25 : config.x,
      y: isMobile ? config.y * 0.22 : config.y,
      rotate: isMobile ? config.rotate * 0.4 : config.rotate,
      scale: isMobile ? 0.95 : config.scale,
      opacity: isMobile ? 0.45 : 0,
      transformOrigin: isMobile ? "center center" : "center bottom",
    });

    /* ================================
       WRAPPER SMALL 3D TILT
    ================================= */

    gsap.set(wrapper, {
      rotateY: isMobile ? 0 : activeIndex % 2 === 0 ? -5 : 5,
      rotateX: isMobile ? 0 : 3,
      transformPerspective: 1200,
    });

    /* ================================
       BACKGROUND INITIAL POSITION
    ================================= */

    gsap.set(background, {
      x: isMobile ? 0 : config.bgX,
      y: isMobile ? 0 : config.bgY,
      scale: isMobile ? 0.99 : 0.98,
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
      duration: isMobile ? 0.42 : 1.35,
      ease: isMobile ? "power2.out" : "power3.out",
      overwrite: true,
    });

    /* ================================
       WRAPPER RETURN
    ================================= */

    gsap.to(wrapper, {
      rotateX: 0,
      rotateY: 0,
      duration: isMobile ? 0.42 : 1.45,
      ease: isMobile ? "power2.out" : "power3.out",
      overwrite: true,
    });

    /* ================================
       PURPLE BACKGROUND PARALLAX
    ================================= */

    gsap.to(background, {
      x: 0,
      y: 0,
      scale: 1,
      duration: isMobile ? 0.45 : 1.5,
      ease: isMobile ? "power2.out" : "power3.out",
      overwrite: true,
    });
  }, [activeIndex]);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="
        relative
        h-[600svh]
        w-full
        bg-white
        text-black
        md:h-auto
        md:overflow-visible
      "
    >
      <div
        ref={pinRef}
        className="
            safari-svh-sticky
            sticky
            top-0
            flex
            h-[100lvh]
            min-h-[560px]
            w-full
            items-center
            justify-center
            overflow-hidden
            bg-white
            pt-[84px]
            pb-5
            sm:pt-24
            sm:pb-6
            md:static
            md:h-[100svh]
            md:min-h-[560px]
            md:pb-16
            md:pt-10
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
              min-h-0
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
              md:content-center
              md:gap-x-8
              md:gap-y-8
              md:px-12
              lg:content-start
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
          <div className="order-1 flex w-full max-w-[540px] shrink-0 flex-col items-center text-center md:hidden">
            <span
              className="
                  inline-flex
                  w-fit
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#7c3aed]
                  px-3.5
                  py-0.5
                  text-[11px]
                  font-medium
                  text-[#111118]
                  sm:px-4
                  sm:py-1
                "
            >
              Features
            </span>

            <h2
              className="
                  mt-2
                  text-[27px]
                  font-semibold
                  leading-[1.08]
                  tracking-[-0.03em]
                  text-[#111118]
                  sm:mt-2.5
                  sm:text-[34px]
                  max-[380px]:text-[24px]
                  max-[340px]:text-[22px]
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
                  mx-auto
                  mt-1.5
                  max-w-[350px]
                  text-[12px]
                  leading-[1.38]
                  text-[#5c5c6b]
                  sm:mt-2
                  sm:max-w-[440px]
                  sm:text-[13.5px]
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
          <div className="order-2 mt-3 flex w-full max-w-[540px] shrink-0 flex-col items-center text-center md:hidden">
            {/* STEP PILLS */}
            <div className="mb-2.5 flex w-full items-center justify-center gap-1.5 sm:mb-3.5 sm:gap-2.5">
              {FEATURES.map((feat, idx) => {
                const isCur = activeIndex === idx;
                return (
                  <button
                    key={feat.number}
                    type="button"
                    onClick={() => {
                      const st = scrollTriggerRef.current;
                      if (st) {
                        const targetProgress = (idx + 0.5) / FEATURES.length;
                        const targetY = st.start + targetProgress * (st.end - st.start);
                        if (window.__lumeLenis) {
                          window.__lumeLenis.scrollTo(targetY, { immediate: true });
                        } else {
                          window.scrollTo({ top: targetY, behavior: "instant" });
                        }
                        ScrollTrigger.update();
                      }
                      setActiveIndex(idx);
                    }}
                    className={`
                        flex items-center justify-center gap-1.5 rounded-full py-1 text-[11.5px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200
                        sm:py-1.5 sm:text-[12px]
                        max-[360px]:py-1 max-[360px]:text-[10.5px]
                        ${isCur
                        ? "bg-gradient-to-r from-[#7e2ef7] to-[#6823e8] px-3.5 sm:px-4 max-[360px]:px-2.5 text-white shadow-[0_6px_18px_rgba(124,58,237,0.34)]"
                        : "bg-[#f1f1f5] px-2.5 sm:px-3 max-[360px]:px-2 text-[#3f3f4a] hover:bg-[#e5e5ec]"
                      }
                      `}
                  >
                    <span>{feat.number}</span>
                    {isCur && (
                      <span className="text-[11.5px] sm:text-[12px] max-[360px]:text-[10.5px]">
                        {feat.title}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* ACTIVE TITLE & DESCRIPTION */}
            <div className="min-h-[74px] w-full max-w-[360px] px-1 sm:min-h-[84px] sm:max-w-md">
              <div className="flex items-center justify-center gap-2">
                {(() => {
                  const ActiveIcon = FEATURES[activeIndex].icon;
                  return (
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#efe6ff] text-[#7c3aed] sm:h-8 sm:w-8">
                      <ActiveIcon size={15} strokeWidth={2} />
                    </span>
                  );
                })()}
                <h3 className="text-[18px] font-bold tracking-[-0.025em] text-[#111118] sm:text-[22px]">
                  {FEATURES[activeIndex].title}
                </h3>
              </div>
              <p className="mt-1 text-[12px] leading-[1.38] text-[#5c5c6b] sm:mt-1.5 sm:text-[13.5px]">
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
                justify-center
                h-full
                min-h-0
                max-h-full
                md:pl-4
                lg:justify-start
                lg:pl-6
              "
          >
            <div className="flex flex-col gap-y-5 lg:gap-y-3.5 xl:gap-y-6">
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
                            duration-500
                            ${isActive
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
                              duration-500
                              ${isActive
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
                              duration-500
                              ${isActive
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

                mt-3
                flex
                flex-1
                min-h-0
                w-full
                max-w-[540px]
                overflow-hidden
                rounded-[24px]

                items-center
                justify-center

                [perspective:1200px]

                md:mt-0
                md:flex-1
                md:h-[min(64vh,640px)]
                lg:h-[min(60vh,540px)]
                md:max-h-full
                md:max-w-none
                md:overflow-visible
                md:rounded-none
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
                  items-center
                  justify-center
                  overflow-hidden
                  p-4
                  sm:p-5
                  rounded-[24px]
                  md:h-full
                  md:items-center
                  md:overflow-visible
                  md:p-8
                  md:rounded-[28px]
                  [transform-style:preserve-3d]
                  will-change-transform
                "
            >
              <img
                ref={imageRef}
                src={
                  FEATURES[activeIndex].image
                }
                alt={
                  FEATURES[activeIndex].title
                }
                className="
                    h-full
                    max-h-full
                    w-auto
                    max-w-full
                    origin-center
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
