import { useLayoutEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SplitText from "./SplitText";

gsap.registerPlugin(ScrollTrigger);

export default function LumeChoiceSection() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const mobileContentRef = useRef(null);

  const textRef = useRef(null);

  // Whole card position
  const nfcCardRef = useRef(null);

  // Actual flipping element
  const nfcFlipRef = useRef(null);

  // Floating wrapper
  const nfcFloatRef = useRef(null);

  const topCardRef = useRef(null);
  const topFloatRef = useRef(null);
  const topNumberRef = useRef(null);

  const bottomCardRef = useRef(null);
  const bottomFloatRef = useRef(null);
  const bottomNumberRef = useRef(null);

  const mobileNfcCardRef = useRef(null);
  const mobileNfcFlipRef = useRef(null);
  const mobileNfcFloatRef = useRef(null);
  const mobileTopCardRef = useRef(null);
  const mobileTopFloatRef = useRef(null);
  const mobileTopNumberRef = useRef(null);
  const mobileBottomCardRef = useRef(null);
  const mobileBottomFloatRef = useRef(null);
  const mobileBottomNumberRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia(sectionRef);

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobileOrTablet: "(max-width: 1023px)",
      },
      (context) => {
        const { isDesktop } = context.conditions;
        if (!isDesktop) {
          const mobileWhiteChars = gsap.utils.toArray(".mobile-choice-white .char");
          const mobilePurpleChars = gsap.utils.toArray(".mobile-choice-purple .char");

          const mNfcCard = mobileNfcCardRef.current;
          const mNfcFlip = mobileNfcFlipRef.current;
          const mNfcFloat = mobileNfcFloatRef.current;
          const mTopCard = mobileTopCardRef.current;
          const mTopFloat = mobileTopFloatRef.current;
          const mTopNumber = mobileTopNumberRef.current;
          const mBottomCard = mobileBottomCardRef.current;
          const mBottomFloat = mobileBottomFloatRef.current;
          const mBottomNumber = mobileBottomNumberRef.current;

          gsap.set(mobileWhiteChars, { color: "#686876" });
          gsap.set(mobilePurpleChars, { color: "#686876" });

          gsap.set(mNfcCard, {
            opacity: 0,
            scale: 0.92,
            rotate: -12,
            transformOrigin: "center center",
          });

          gsap.set(mNfcFlip, {
            rotateY: 0,
            transformPerspective: 1200,
            transformStyle: "preserve-3d",
            transformOrigin: "center center",
          });

          gsap.set(mTopCard, { opacity: 0, x: -16, y: -8, scale: 0.96 });
          gsap.set(mBottomCard, { opacity: 0, x: 16, y: 8, scale: 0.96 });
          if (mTopNumber) mTopNumber.textContent = "0%";
          if (mBottomNumber) mBottomNumber.textContent = "0%";

          // Sticky text illumination & 3D card flip (native sticky on mobile/tablet)
          const mobilePinnedTimeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          });

          mobilePinnedTimeline
            .to(
              mobileWhiteChars,
              {
                color: "#ffffff",
                stagger: 0.025,
                duration: 1.4,
                ease: "none",
              },
              "abc"
            )
            .to(
              mobilePurpleChars,
              {
                color: "#a875ff",
                stagger: 0.025,
                duration: 0.7,
                ease: "none",
              },
              "abc+=0.45"
            )
            .to(
              mNfcFlip,
              {
                rotateY: 180,
                duration: 1.8,
                ease: "none",
              },
              "abc"
            )
            .to(mNfcFlip, {
              rotateY: 180,
              duration: 0.4,
              ease: "none",
            });

          // Card entrances
          gsap.to(mNfcCard, {
            opacity: 1,
            scale: 1,
            rotate: -8,
            duration: 0.95,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          });

          gsap.to(mTopCard, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.85,
            delay: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              once: true,
            },
          });

          gsap.to(
            { value: 0 },
            {
              value: 87,
              duration: 1.1,
              delay: 0.15,
              ease: "power2.out",
              snap: { value: 1 },
              onUpdate() {
                if (mTopNumber) {
                  mTopNumber.textContent = `${this.targets()[0].value}%`;
                }
              },
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 72%",
                once: true,
              },
            }
          );

          gsap.to(mBottomCard, {
            opacity: 1,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.85,
            delay: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              once: true,
            },
          });

          gsap.to(
            { value: 0 },
            {
              value: -47,
              duration: 1.1,
              delay: 0.25,
              ease: "power2.out",
              snap: { value: 1 },
              onUpdate() {
                if (mBottomNumber) {
                  mBottomNumber.textContent = `${this.targets()[0].value}%`;
                }
              },
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
                once: true,
              },
            }
          );

          // Continuous floating motion
          gsap.to(mNfcFloat, {
            y: -6,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
          gsap.to(mTopFloat, {
            y: -6,
            duration: 2.7,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
          gsap.to(mBottomFloat, {
            y: -5,
            duration: 3.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });

          ScrollTrigger.refresh();
          return;
        }
        const desktopWhiteChars = gsap.utils.toArray(".desktop-choice-white .char");
        const desktopPurpleChars = gsap.utils.toArray(".desktop-choice-purple .char");
        const pinDistance = "+=280%";

        const nfcCard = nfcCardRef.current;
        const nfcFlip = nfcFlipRef.current;
        const nfcFloat = nfcFloatRef.current;

        const topCard = topCardRef.current;
        const topFloat = topFloatRef.current;
        const topNumber = topNumberRef.current;

        const bottomCard = bottomCardRef.current;
        const bottomFloat = bottomFloatRef.current;
        const bottomNumber = bottomNumberRef.current;

        /* =====================================================
           INITIAL STATES
        ===================================================== */

        gsap.set(desktopWhiteChars, { color: "#686876" });
        gsap.set(desktopPurpleChars, { color: "#686876" });

        gsap.set(nfcCard, {
          opacity: 0,
          x: 70,
          y: 0,
          rotate: -12,
          scale: 0.92,
          zIndex: 10,
          transformOrigin: "center center",
        });

        gsap.set(topCard, {
          opacity: 0,
          x: -40,
          y: -30,
          scale: 0.92,
          rotate: -4,
          zIndex: 40,
        });

        gsap.set(bottomCard, {
          opacity: 0,
          x: 40,
          y: 30,
          scale: 0.92,
          rotate: 4,
          zIndex: 40,
        });

        gsap.set(nfcFlip, {
          rotateY: 0,
          transformPerspective: 1200,
          transformStyle: "preserve-3d",
          transformOrigin: "center center",
        });

        gsap.set(topNumber, {
          textContent: "0%",
        });

        gsap.set(bottomNumber, {
          textContent: "0%",
        });

        /* =====================================================
           PINNED TEXT REVEAL, THEN CARD FLIP (DESKTOP ONLY PIN)
        ===================================================== */

        const pinnedTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: pinDistance,
            pin: contentRef.current,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        pinnedTimeline
          .to(
            desktopWhiteChars,
            {
              color: "#ffffff",
              stagger: 0.025,
              duration: 1.4,
              ease: "none",
            },
            "abc"
          )
          .to(
            desktopPurpleChars,
            {
              color: "#a875ff",
              stagger: 0.025,
              duration: 0.7,
              ease: "none",
            },
            "abc+=0.45"
          )
          .to(
            nfcFlip,
            {
              rotateY: 180,
              duration: 1.8,
              ease: "none",
            },
            "abc"
          )
          .to(nfcFlip, {
            rotateY: 180,
            duration: 0.4,
            ease: "none",
          });

        /* =====================================================
           NFC ENTRANCE
        ===================================================== */

        gsap.to(nfcCard, {
          opacity: 1,
          x: 0,
          y: 0,
          rotate: -8,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });

        /* =====================================================
           TOP CARD ENTRANCE
        ===================================================== */

        gsap.to(topCard, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 1,
          delay: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        });

        gsap.to(
          { value: 0 },
          {
            value: 87,
            duration: 1.1,
            delay: 0.25,
            ease: "power2.out",
            snap: {
              value: 1,
            },
            onUpdate() {
              if (topNumber) {
                topNumber.textContent = `${this.targets()[0].value}%`;
              }
            },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              once: true,
            },
          }
        );

        /* =====================================================
           BOTTOM CARD ENTRANCE
        ===================================================== */

        gsap.to(bottomCard, {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
          duration: 1,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        });

        gsap.to(
          { value: 0 },
          {
            value: -47,
            duration: 1.1,
            delay: 0.4,
            ease: "power2.out",
            snap: {
              value: 1,
            },
            onUpdate() {
              if (bottomNumber) {
                bottomNumber.textContent = `${this.targets()[0].value}%`;
              }
            },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              once: true,
            },
          }
        );

        /* =====================================================
           CARDS UPLIFT TOGETHER
        ===================================================== */

        const upliftTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 58%",
            end: "bottom 20%",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        upliftTimeline.to(
          nfcCard,
          {
            y: -85,
            x: -8,
            scale: 1.03,
            ease: "none",
          },
          0
        );

        upliftTimeline.to(
          topCard,
          {
            y: -90,
            x: -15,
            scale: 1.02,
            rotate: -3,
            ease: "none",
          },
          0
        );

        upliftTimeline.to(
          bottomCard,
          {
            y: -85,
            x: 8,
            scale: 1.02,
            rotate: 2,
            ease: "none",
          },
          0
        );

        /* =====================================================
           FLOATING
        ===================================================== */

        gsap.to(nfcFloat, {
          y: -6,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(topFloat, {
          y: -7,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        gsap.to(bottomFloat, {
          y: -6,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        ScrollTrigger.refresh();
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="
        relative
        h-[240svh]
        w-full
        overflow-x-clip
        bg-[#040208]
        lg:h-auto
        lg:min-h-screen
        lg:overflow-hidden
        lg:bg-black
      "
    >
      {/* =====================================================
          MOBILE & TABLET VERSION (<lg)
      ====================================================== */}
      <div
        ref={mobileContentRef}
        className="
          sticky
          top-0
          flex
          h-[100svh]
          max-lg:supports-[height:100dvh]:h-[100dvh]
          min-h-[560px]
          w-full
          flex-col
          justify-center
          overflow-hidden
          pt-[68px]
          pb-6
          lg:hidden
        "
      >
        {/* Ambient Purple & Horizon Glows */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_45%,rgba(124,58,237,0.22),transparent_72%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(ellipse_85%_50%_at_50%_75%,rgba(147,83,255,0.42),rgba(104,44,214,0.16)_50%,transparent_75%)]" />

        <div className="relative z-10 mx-auto w-full max-w-[540px] px-5 py-4 sm:px-8 sm:py-6">
          {/* HEADING & SUBTITLE */}
          <div>
            <h2 className="text-[28px] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[34px] max-[365px]:text-[25px]">
              <span className="mobile-choice-white block">
                <SplitText text="Your phone isn't" charClassName="text-[#686876]" />
              </span>
              <span className="mobile-choice-white block">
                <SplitText text="the problem." charClassName="text-[#686876]" />
              </span>
              <span className="block">
                <span className="mobile-choice-white">
                  <SplitText text="The" charClassName="text-[#686876]" />
                </span>{" "}
                <span className="mobile-choice-purple">
                  <SplitText text="next tap" charClassName="text-[#686876]" />
                </span>{" "}
                <span className="mobile-choice-white">
                  <SplitText text="is." charClassName="text-[#686876]" />
                </span>
              </span>
            </h2>

            <p className="mt-2.5 max-w-[345px] text-[13.5px] leading-[1.48] text-white/75 sm:max-w-[440px] sm:text-[15px]">
              Lume turns every unlock into a deliberate choice with a simple NFC card.
            </p>
          </div>

          {/* CARD STACK */}
          <div className="relative mx-auto mt-6 h-[285px] w-full max-w-[380px] sm:mt-8 sm:h-[320px] sm:max-w-[440px]">
            {/* CENTER ANGLED & 3D FLIPPING NFC CARD (static centering wrapper) */}
            <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
              <div
                ref={mobileNfcCardRef}
                className="
                  h-[150px]
                  w-[242px]
                  max-[365px]:h-[132px]
                  max-[365px]:w-[214px]
                  sm:h-[172px]
                  sm:w-[276px]
                "
              >
                <div ref={mobileNfcFloatRef} className="h-full w-full">
                  <div className="h-full w-full [perspective:1200px]">
                    <div
                      ref={mobileNfcFlipRef}
                      style={{ transformStyle: "preserve-3d" }}
                      className="relative h-full w-full"
                    >
                      {/* FRONT FACE */}
                      <div
                        style={{
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          transform: "rotateY(0deg) translateZ(1px)",
                        }}
                        className="
                          absolute
                          inset-0
                          h-full
                          w-full
                          overflow-hidden
                          rounded-[16px]
                          border
                          border-[#a875ff]/45
                          shadow-[0_0_40px_rgba(139,92,246,0.38)]
                        "
                      >
                        <img
                          src="/CardFront.png"
                          alt="Lume NFC Card Front"
                          className="h-full w-full object-cover"
                          draggable="false"
                        />
                      </div>

                      {/* BACK FACE */}
                      <div
                        style={{
                          backfaceVisibility: "hidden",
                          WebkitBackfaceVisibility: "hidden",
                          transform: "rotateY(180deg) translateZ(1px)",
                        }}
                        className="
                          absolute
                          inset-0
                          h-full
                          w-full
                          overflow-hidden
                          rounded-[16px]
                          border
                          border-[#a875ff]/45
                          shadow-[0_0_40px_rgba(139,92,246,0.38)]
                        "
                      >
                        <img
                          src="/CardBack.png"
                          alt="Lume NFC Card Back"
                          className="h-full w-full object-cover"
                          draggable="false"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* TOP-LEFT CARD: 87% */}
            <div
              ref={mobileTopCardRef}
              className="
                absolute
                left-0
                top-1
                z-20
                w-[188px]
                max-[365px]:w-[164px]
                sm:w-[218px]
              "
            >
              <div
                ref={mobileTopFloatRef}
                className="
                  rounded-[16px]
                  border
                  border-[#a875ff]/45
                  bg-gradient-to-br
                  from-[#2c1554]/95
                  via-[#19112b]/95
                  to-[#120e1d]/95
                  p-3.5
                  shadow-[0_0_26px_rgba(139,92,246,0.25)]
                  backdrop-blur-md
                  max-[365px]:p-3
                  sm:p-4
                "
              >
                <p className="text-[10.5px] font-medium text-white/65">Focus Impact</p>

                <div className="mt-1.5 flex items-center gap-1.5">
                  <span
                    ref={mobileTopNumberRef}
                    className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white sm:text-[28px]"
                  >
                    0%
                  </span>
                  <ArrowUpRight size={19} strokeWidth={2.5} className="text-[#22c55e]" />
                </div>

                <p className="mt-1.5 text-[11.5px] font-semibold leading-snug text-white sm:text-[12.5px]">
                  Users stay focused longer
                </p>
                <p className="mt-1 text-[9.5px] leading-[1.35] text-white/60 sm:text-[10px]">
                  Small moments of friction lead to better attention.
                </p>
              </div>
            </div>

            {/* BOTTOM-RIGHT CARD: -47% */}
            <div
              ref={mobileBottomCardRef}
              className="
                absolute
                bottom-1
                right-0
                z-20
                w-[188px]
                max-[365px]:w-[164px]
                sm:w-[218px]
              "
            >
              <div
                ref={mobileBottomFloatRef}
                className="
                  rounded-[16px]
                  border
                  border-[#a875ff]/45
                  bg-gradient-to-br
                  from-[#2c1554]/95
                  via-[#19112b]/95
                  to-[#120e1d]/95
                  p-3.5
                  shadow-[0_0_26px_rgba(139,92,246,0.25)]
                  backdrop-blur-md
                  max-[365px]:p-3
                  sm:p-4
                "
              >
                <p className="text-[10.5px] font-medium text-white/65">Focus Impact</p>

                <div className="mt-1.5 flex items-center gap-1.5">
                  <span
                    ref={mobileBottomNumberRef}
                    className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white sm:text-[28px]"
                  >
                    0%
                  </span>
                  <ArrowDownRight size={19} strokeWidth={2.5} className="text-[#22c55e]" />
                </div>

                <p className="mt-1.5 text-[11.5px] font-semibold leading-snug text-white sm:text-[12.5px]">
                  Avg. screen time
                </p>
                <p className="mt-1 text-[9.5px] leading-[1.35] text-white/60 sm:text-[10px]">
                  Break the scroll before it becomes a habit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          DESKTOP VERSION (>=lg)
      ====================================================== */}
      <div
        ref={contentRef}
        className="
          relative
          hidden
          lg:flex
          mx-auto
          min-h-screen
          w-full
          max-w-[1920px]
          items-center
          px-[5vw]
        "
      >
        {/* Desktop Ambient Purple & Horizon Glows */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_72%_52%,rgba(124,58,237,0.22),transparent_72%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(ellipse_60%_55%_at_70%_95%,rgba(147,83,255,0.40),rgba(104,44,214,0.14)_50%,transparent_75%)]" />

        {/* =====================================================
            LEFT SIDE
        ===================================================== */}

        <div className="relative z-20 w-1/2 pr-[4vw]">
          <h2
            ref={textRef}
            className="
              choice-text
              max-w-[580px]
              text-[clamp(34px,3.1vw,48px)]
              font-semibold
              leading-[1.06]
              tracking-[-0.03em]
            "
          >
            <span className="desktop-choice-white block">
              <SplitText text="Your phone isn't" charClassName="text-[#686876]" />
            </span>
            <span className="desktop-choice-white block">
              <SplitText text="the problem." charClassName="text-[#686876]" />
            </span>
            <span className="block">
              <span className="desktop-choice-white">
                <SplitText text="The" charClassName="text-[#686876]" />
              </span>{" "}
              <span className="desktop-choice-purple">
                <SplitText text="next tap" charClassName="text-[#686876]" />
              </span>{" "}
              <span className="desktop-choice-white">
                <SplitText text="is." charClassName="text-[#686876]" />
              </span>
            </span>
          </h2>

          <p className="mt-4 max-w-[420px] text-[clamp(14px,1.05vw,17px)] leading-[1.5] text-white/75">
            Lume turns every unlock into a deliberate choice with a simple NFC card.
          </p>
        </div>

        {/* =====================================================
            RIGHT VISUAL
        ===================================================== */}

        <div className="relative z-10 flex h-[540px] w-1/2 items-center justify-center">
          <div className="relative h-[470px] w-full max-w-[560px]">
            {/* =================================================
                FLIPPING NFC CARD
            ================================================= */}

            <div
              ref={nfcCardRef}
              className="
                absolute
                left-[24%]
                top-[31%]
                z-10
                h-[185px]
                w-[305px]
              "
            >
              <div
                ref={nfcFloatRef}
                className="h-full w-full [perspective:1200px]"
              >
                {/* ACTUAL FLIPPER */}

                <div
                  ref={nfcFlipRef}
                  className="relative h-full w-full [transform-style:preserve-3d]"
                >
                  {/* FRONT SIDE */}
                  <div
                    className="
                      absolute
                      inset-0
                      h-full
                      w-full
                      overflow-hidden
                      rounded-[18px]
                      border
                      border-[#a875ff]/45
                      shadow-[0_0_50px_rgba(139,92,246,0.38)]
                      [backface-visibility:hidden]
                      [-webkit-backface-visibility:hidden]
                    "
                  >
                    <img
                      src="/CardFront.png"
                      alt="Lume NFC Card Front"
                      className="h-full w-full object-cover"
                      draggable="false"
                    />
                  </div>

                  {/* BACK SIDE */}
                  <div
                    className="
                      absolute
                      inset-0
                      h-full
                      w-full
                      overflow-hidden
                      rounded-[18px]
                      border
                      border-[#a875ff]/45
                      shadow-[0_0_50px_rgba(139,92,246,0.38)]
                      [transform:rotateY(180deg)]
                      [backface-visibility:hidden]
                      [-webkit-backface-visibility:hidden]
                    "
                  >
                    <img
                      src="/CardBack.png"
                      alt="Lume NFC Card Back"
                      className="h-full w-full object-cover"
                      draggable="false"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* =================================================
                87% CARD
            ================================================= */}

            <div
              ref={topCardRef}
              className="
                absolute
                left-[4%]
                top-[6%]
                z-40
                isolate
                pointer-events-none
                w-[235px]
              "
            >
              <div ref={topFloatRef} className="h-full w-full">
                <div
                  className="
                    h-full
                    w-full
                    rounded-[16px]
                    border
                    border-[#a875ff]/45
                    bg-gradient-to-br
                    from-[#2c1554]/95
                    via-[#19112b]/95
                    to-[#120e1d]/95
                    p-4
                    shadow-[0_0_30px_rgba(139,92,246,0.25)]
                    backdrop-blur-md
                  "
                >
                  <p className="text-[11px] font-medium text-white/65">
                    Focus Impact
                  </p>

                  <div className="mt-2 flex items-center gap-1.5">
                    <span
                      ref={topNumberRef}
                      className="text-[30px] font-semibold leading-none tracking-[-0.02em] text-white"
                    >
                      0%
                    </span>
                    <ArrowUpRight size={22} strokeWidth={2.5} className="text-[#22c55e]" />
                  </div>

                  <p className="mt-2 text-[13px] font-semibold leading-snug text-white">
                    Users stay focused longer
                  </p>

                  <p className="mt-1 text-[10.5px] leading-[1.35] text-white/60">
                    Small moments of friction lead to better attention.
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                -47% CARD
            ================================================= */}

            <div
              ref={bottomCardRef}
              className="
                absolute
                bottom-[6%]
                right-[6%]
                z-40
                isolate
                pointer-events-none
                w-[235px]
              "
            >
              <div ref={bottomFloatRef} className="h-full w-full">
                <div
                  className="
                    h-full
                    w-full
                    rounded-[16px]
                    border
                    border-[#a875ff]/45
                    bg-gradient-to-br
                    from-[#2c1554]/95
                    via-[#19112b]/95
                    to-[#120e1d]/95
                    p-4
                    shadow-[0_0_30px_rgba(139,92,246,0.25)]
                    backdrop-blur-md
                  "
                >
                  <p className="text-[11px] font-medium text-white/65">
                    Focus Impact
                  </p>

                  <div className="mt-2 flex items-center gap-1.5">
                    <span
                      ref={bottomNumberRef}
                      className="text-[30px] font-semibold leading-none tracking-[-0.02em] text-white"
                    >
                      0%
                    </span>
                    <ArrowDownRight size={22} strokeWidth={2.5} className="text-[#22c55e]" />
                  </div>

                  <p className="mt-2 text-[13px] font-semibold leading-snug text-white">
                    Avg. screen time
                  </p>

                  <p className="mt-1 text-[10.5px] leading-[1.35] text-white/60">
                    Break the scroll before it becomes a habit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
