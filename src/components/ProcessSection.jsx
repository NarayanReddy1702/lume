import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PhoneMockup from "./PhoneMockup.jsx";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    n: "01",
    title: (
      <>
       Open Your App .. Setup Your 
        <br />
        <span className="whitespace-nowrap">profile (Onboardining)</span>
      </>
    ),
    body: "Choose the apps that pull you away from what matters. Once locked, they stay locked.",
    // img:"/iPhone2.png"
    img: "./images/works/3.gif"
  },
  {
    n: "02",
    title: (
      <>
        Shedule your time (Setup 
        <br />
        <span className="whitespace-nowrap"> Your Session and block Section)</span>
      </>
    ),
    body: "Instead of another tap, reach for your Lume Card. That small pause turns every unlock into a choice.",
    // img:"/iPhone4.png"
    img: "./images/works/4.gif"
  },
  {
    n: "03",
    title: (
      <>
        Unblock your 
        <br />
        <span className="whitespace-nowrap">with card</span>
      </>
    ),
    body: "Track your sessions, streaks, and progress over time. Small choices today, lasting change tomorrow.",
    // img:"/iPhone3.png"
    img: "./images/works/5.gif"
  },
];

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const panelsRef = useRef([]);
  const dotsRef = useRef([]);
  const progressRef = useRef(null);
  const activeStepRef = useRef(-1);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef);

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobileOrTablet: "(max-width: 1023px)",
      },
      (context) => {
        const { isDesktop } = context.conditions;
        const panels = panelsRef.current;
        const dots = dotsRef.current;
        activeStepRef.current = -1;

        // ------------------------------------------
        // INITIAL STATE
        // ------------------------------------------

        gsap.set(panels, {
          opacity: 0,
          y: 40,
          scale: 0.97,
        });

        gsap.set(panels[0], {
          opacity: 1,
          y: 0,
          scale: 1,
        });

        const handleUpdate = (self) => {
          const progress = self.progress;

          // ----------------------------------------
          // PROGRESS LINE
          // ----------------------------------------

          gsap.set(progressRef.current, {
            height: `${progress * 100}%`,
          });

          // ----------------------------------------
          // CURRENT STEP
          // ----------------------------------------

          const total = STEPS.length;

          const currentStep = Math.min(
            total - 1,
            Math.floor(progress * total)
          );

          // ----------------------------------------
          // DOTS
          // ----------------------------------------

          if (currentStep !== activeStepRef.current) {
            const prevStep = activeStepRef.current;
            activeStepRef.current = currentStep;

            dots.forEach((dot, index) => {
              const active = index === currentStep;
              const completed = index < currentStep;

              gsap.to(dot, {
                scale: active ? 1.5 : 1,

                backgroundColor:
                  active || completed
                    ? "#b9a6ff"
                    : "rgba(255,255,255,0.18)",

                duration: 0.45,

                overwrite: true,
              });
            });

            if (!isDesktop) {
              const movingDown = prevStep === -1 || currentStep > prevStep;
              panels.forEach((panel, index) => {
                if (!panel) return;
                if (index === currentStep) {
                  gsap.fromTo(
                    panel,
                    { opacity: 0, y: movingDown ? 26 : -26, scale: 0.98 },
                    {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      duration: 0.75,
                      ease: "power3.out",
                      overwrite: true,
                    }
                  );
                } else {
                  gsap.to(panel, {
                    opacity: 0,
                    y: index < currentStep ? -24 : 24,
                    scale: 0.98,
                    duration: 0.5,
                    ease: "power2.out",
                    overwrite: true,
                  });
                }
              });
            }
          }

          // ----------------------------------------
          // PANELS (Desktop continuous scrub)
          // ----------------------------------------

          if (isDesktop) {
            panels.forEach((panel, index) => {
              if (!panel) return;

              const stepStart = index / total;
              const stepEnd = (index + 1) / total;

              const localProgress =
                (progress - stepStart) /
                (stepEnd - stepStart);

              // Active panel
              if (
                progress >= stepStart &&
                (index === total - 1 ? progress <= stepEnd : progress < stepEnd)
              ) {
                const fadeIn = gsap.utils.clamp(
                  0,
                  1,
                  localProgress * 4
                );

                gsap.set(panel, {
                  opacity: fadeIn,
                  y: 40 - fadeIn * 40,
                  scale: 0.97 + fadeIn * 0.03,
                });
              }

              // Previous panels
              else if (index < currentStep) {
                gsap.set(panel, {
                  opacity: 0,
                  y: -40,
                  scale: 0.97,
                });
              }

              // Future panels
              else {
                gsap.set(panel, {
                  opacity: 0,
                  y: 40,
                  scale: 0.97,
                });
              }
            });
          }
        };

        // ------------------------------------------
        // MAIN SCROLL TRIGGER
        // ------------------------------------------

        ScrollTrigger.create(
          isDesktop
            ? {
                trigger: sectionRef.current,
                pin: pinRef.current,
                start: "top top",
                end: () =>
                  `+=${Math.round((STEPS.length - 1) * (pinRef.current?.offsetHeight || window.innerHeight) * 1.65)}`,
                scrub: 1.35,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: handleUpdate,
              }
            : {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom bottom",
                scrub: true,
                invalidateOnRefresh: true,
                onUpdate: handleUpdate,
              }
        );

        requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    );

    return () => {
      mm.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative h-[350svh] w-full bg-black lg:h-auto lg:overflow-visible"
    >
      {/* ============================================
          THIS ELEMENT GETS PINNED
      ============================================ */}

      <div
        ref={pinRef}
        className="
          sticky
          top-0
          h-[100lvh]
          min-h-[560px]
          w-full
          overflow-hidden
          bg-black
          max-lg:[transform:translate3d(0,0,0)]
          lg:static
          lg:h-[100svh]
          lg:min-h-[620px]
        "
      >
        <div
          className="
            mx-auto
            flex
            h-full
            w-full
            max-w-[1400px]
            items-start
            px-5
            pt-[72px]
            pb-4
            sm:px-6
            sm:pt-20
            sm:pb-6
            md:items-center
            md:pt-20
            md:pb-8
            lg:items-center
            lg:px-10
            lg:py-0
          "
        >
          <div
            className="
              grid
              h-full
              w-full
              grid-cols-1
              grid-rows-[auto_minmax(0,1fr)]
              items-stretch
              gap-3
              sm:gap-5
              md:h-auto
              md:grid-rows-none
              md:items-center
              md:gap-8
              lg:h-auto
              lg:grid-cols-[0.8fr_1.2fr]
              lg:grid-rows-none
              lg:items-center
              lg:gap-20
            "
          >
            {/* ========================================
                LEFT SIDE
                DOES NOT CHANGE
            ======================================== */}

            <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
              <span
                className="
                  inline-flex
                  rounded-full
                  border
                  border-[#8b5cf6]/70
                  bg-[#170b2e]/75
                  px-4
                  py-1.5
                  text-[11px]
                  font-medium
                  tracking-wide
                  text-white/95
                  shadow-[0_0_20px_rgba(139,92,246,0.35)]
                  sm:px-5
                  sm:py-2
                "
              >
                How it works
              </span>

              <h2
                className="
                  mx-auto
                  mt-2.5
                  max-w-[520px]
                  text-2xl
                  font-semibold
                  leading-[1.05]
                  tracking-[-0.03em]
                  text-white
                  sm:mt-6
                  sm:text-4xl
                  md:text-5xl
                  lg:mx-0
                "
              >
                Designed to protect
                <br />

                <span className="text-[#9D5CFF]">
                  your attention.
                </span>
              </h2>

              <p
                className="
                  mx-auto
                  mt-2
                  max-w-[430px]
                  text-xs
                  leading-relaxed
                  text-white/40
                  sm:mt-5
                  sm:text-sm
                  lg:mx-0
                "
              >
                Lume combines smart software with a
                physical NFC card to make distraction
                harder, focus easier, and better habits
                more intentional.
              </p>
            </div>

            {/* ========================================
                RIGHT SIDE
            ======================================== */}

            <div
              className="
                relative
                flex
                h-full
                min-h-[240px]
                sm:min-h-[340px]
                md:h-[460px]
                lg:h-[600px]
                xl:h-[540px]
                w-full
                items-center
              "
            >
              {/* Progress rail */}

              <div
                className="
                  relative
                  h-full
                  w-px
                  shrink-0
                  bg-white/10
                "
              >
                {/* Progress */}

                <div
                  ref={progressRef}
                  className="
                    absolute
                    left-0
                    top-0
                    w-px
                    bg-gradient-to-b
                    from-[#b9a6ff]
                    to-[#6941c6]
                  "
                />

                {/* Dots */}

                {STEPS.map((step, index) => (
                  <span
                    key={step.n}
                    ref={(el) => {
                      dotsRef.current[index] = el;
                    }}
                    className="
                      absolute
                      left-1/2
                      h-2
                      w-2
                      -translate-x-1/2
                      rounded-full
                      bg-white/20
                    "
                    style={{
                      top:
                        index === 0
                          ? "0%"
                          : index === STEPS.length - 1
                            ? "100%"
                            : `${(index /
                              (STEPS.length - 1)) *
                            100
                            }%`,
                    }}
                  />
                ))}
              </div>

              {/* ======================================
                  ANIMATED PANELS
              ====================================== */}

              <div
                className="
                  relative
                  ml-4
                  sm:ml-8
                  h-full
                  flex-1
                  border border-zinc-800 
                  rounded-md
                "
              >
                {STEPS.map((step, index) => (
                  <div
                    key={step.n}
                    ref={(el) => {
                      panelsRef.current[index] = el;
                    }}
                    className="
                      absolute
                      inset-0
                      flex
                      flex-col
                      md:flex-row
                      justify-between
                      items-center
                      overflow-hidden
                      p-3.5
                      min-[380px]:p-4
                      sm:p-6
                      md:p-6
                      lg:p-10
                    "
                  >
                    {/* Text */}

                    <div className="w-full md:w-[270px] lg:w-[320px] shrink-0 text-left z-10">
                      <span
                        className="
                          text-lg
                          sm:text-xl
                          font-medium
                          tracking-wide
                          text-white/30
                        "
                      >
                        {step.n}
                      </span>

                      <h3
                        className="
                          mt-1
                          sm:mt-3
                          text-lg
                          sm:text-2xl
                          md:text-[18.5px]
                          md:leading-[1.15]
                          lg:text-2xl
                          lg:leading-[1.05]
                          font-semibold
                          leading-[1.05]
                          tracking-tight
                          text-white
                        "
                      >
                        {step.title}
                      </h3>

                      <p
                        className="
                          mt-2
                          sm:mt-4
                          text-[11px]
                          sm:text-xs
                          leading-relaxed
                          text-white/40
                        "
                      >
                        {step.body}
                      </p>
                    </div>

                    {/* Phone */}

                    <div className="flex-1 min-h-0 relative w-full pt-2 md:h-full md:pt-0 flex justify-center md:justify-end items-end md:items-center lg:items-end">
                      <img
                        className="bottom-0 h-full max-h-full md:h-[94%] lg:h-[96%] md:max-h-[96%] lg:max-h-[98%] w-auto max-w-full object-contain select-none"
                        src={step.img}
                        alt="Lume app preview"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
