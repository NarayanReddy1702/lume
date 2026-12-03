import { useLayoutEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import SplitText from "./SplitText";

gsap.registerPlugin(ScrollTrigger);

export default function RealFrictionSection() {
  const sectionRef = useRef(null);

  const leftPhoneRef = useRef(null);
  const rightPhoneRef = useRef(null);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia(sectionRef);

    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobileOrTablet: "(max-width: 1023px)",
      },
      (context) => {
        const { isDesktop } = context.conditions;

        const titleChars = gsap.utils.toArray(".friction-title .char");
        const secondLineChars = gsap.utils.toArray(".friction-second-line .char");
        const highlightChars = gsap.utils.toArray(".friction-highlight .char");
        const descriptionChars = gsap.utils.toArray(".friction-description .char");

        if (isDesktop) {
          /* =====================================================
             DESKTOP: INITIAL TEXT COLORS & PINNED TIMELINE
          ===================================================== */
          gsap.set(titleChars, { color: "#555555" });
          gsap.set(secondLineChars, { color: "#4c4c4c" });
          gsap.set(highlightChars, { color: "#4c4c4c" });
          gsap.set(descriptionChars, { color: "#3f3f3f" });

          gsap.set(leftPhoneRef.current, {
            opacity: 0,
            x: -100,
            y: 80,
            rotate: -7,
            scale: 0.92,
            transformOrigin: "center bottom",
          });

          gsap.set(rightPhoneRef.current, {
            opacity: 0,
            x: 100,
            y: 80,
            rotate: 7,
            scale: 0.92,
            transformOrigin: "center bottom",
          });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=1800",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          timeline.to(
            titleChars,
            {
              color: "#ffffff",
              stagger: { each: 0.025, from: "start" },
              ease: "none",
            },
            0
          );

          timeline.to(
            secondLineChars,
            {
              color: "#ffffff",
              stagger: { each: 0.025, from: "start" },
              ease: "none",
            },
            0.35
          );

          timeline.to(
            highlightChars,
            {
              color: "#a875ff",
              stagger: { each: 0.025, from: "start" },
              ease: "none",
            },
            0.5
          );

          timeline.to(
            descriptionChars,
            {
              color: "#a1a1aa",
              stagger: { each: 0.008, from: "start" },
              ease: "none",
            },
            0.7
          );

          timeline.to(
            leftPhoneRef.current,
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              ease: "power2.out",
            },
            0.4
          );

          timeline.to(
            rightPhoneRef.current,
            {
              opacity: 1,
              x: 0,
              y: 0,
              rotate: 0,
              scale: 1,
              ease: "power2.out",
            },
            0.5
          );

          timeline.to(
            leftPhoneRef.current,
            { y: -15, ease: "none" },
            1.15
          );

          timeline.to(
            rightPhoneRef.current,
            { y: -20, ease: "none" },
            1.15
          );
        } else {
          /* =====================================================
             MOBILE & TABLET: SCROLL-LINKED ANIMATIONS (NO PIN)
          ===================================================== */
          gsap.set(titleChars, { color: "#686876" });
          gsap.set(secondLineChars, { color: "#686876" });
          gsap.set(highlightChars, { color: "#686876" });
          gsap.set(descriptionChars, { color: "rgba(255, 255, 255, 0.35)" });

          gsap.set(leftPhoneRef.current, {
            opacity: 0,
            x: -36,
            y: 42,
            rotate: -5,
            scale: 0.94,
            transformOrigin: "center bottom",
          });

          gsap.set(rightPhoneRef.current, {
            opacity: 0,
            x: 36,
            y: 42,
            rotate: 5,
            scale: 0.94,
            transformOrigin: "center bottom",
          });

          const mobileTextTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              end: "top 28%",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });

          mobileTextTl
            .to(
              titleChars,
              {
                color: "#ffffff",
                stagger: { each: 0.02, from: "start" },
                ease: "none",
              },
              0
            )
            .to(
              secondLineChars,
              {
                color: "#ffffff",
                stagger: { each: 0.02, from: "start" },
                ease: "none",
              },
              0.25
            )
            .to(
              highlightChars,
              {
                color: "#a875ff",
                stagger: { each: 0.02, from: "start" },
                ease: "none",
              },
              0.38
            )
            .to(
              descriptionChars,
              {
                color: "rgba(255, 255, 255, 0.78)",
                stagger: { each: 0.008, from: "start" },
                ease: "none",
              },
              0.5
            );

          const mobilePhonesTl = gsap.timeline({
            scrollTrigger: {
              trigger: leftPhoneRef.current,
              start: "top 88%",
              end: "top 42%",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          });

          mobilePhonesTl
            .to(
              leftPhoneRef.current,
              {
                opacity: 1,
                x: 0,
                y: 0,
                rotate: 0,
                scale: 1,
                ease: "power2.out",
              },
              0
            )
            .to(
              rightPhoneRef.current,
              {
                opacity: 1,
                x: 0,
                y: 0,
                rotate: 0,
                scale: 1,
                ease: "power2.out",
              },
              0.08
            );
        }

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
        min-h-screen
        w-full
        overflow-hidden
        bg-[#040208]
        text-white
      "
    >
      {/* Ambient top & bottom purple stage glows */}
      <div
        className="
          pointer-events-none
          absolute
          inset-0
          bg-[radial-gradient(ellipse_90%_55%_at_50%_15%,rgba(116,58,235,0.20),transparent_70%)]
        "
      />
      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          bottom-0
          h-[42%]
          bg-[radial-gradient(ellipse_90%_60%_at_50%_96%,rgba(147,83,255,0.52),rgba(104,44,214,0.22)_46%,transparent_75%)]
        "
      />
      <div
        className="
          pointer-events-none
          absolute
          inset-x-0
          bottom-0
          h-28
          bg-[radial-gradient(ellipse_70%_70%_at_50%_100%,rgba(168,117,255,0.45),transparent_72%)]
          blur-xl
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-screen
          w-full
          max-w-[1500px]
          flex-col
          items-center
          justify-center
          px-5
          pt-20
          pb-12

          sm:px-8
          sm:pt-24
          sm:pb-14

          lg:px-16
          lg:py-16
        "
      >
        {/* =====================================================
            TOP LABEL
        ===================================================== */}

        <div>
          <span
            className="
              inline-flex
              items-center
              justify-center
              rounded-full
              border
              border-[#8b5cf6]/60
              bg-[#170b2e]/80
              px-5
              py-1.5
              text-[11px]
              font-medium
              tracking-[0.02em]
              text-white/95
              shadow-[0_0_22px_rgba(139,92,246,0.45),inset_0_0_12px_rgba(139,92,246,0.2)]

              lg:mt-6
              lg:text-[10px]
            "
          >
            Real Friction
          </span>
        </div>

        {/* =====================================================
            HEADING
        ===================================================== */}

        <div className="mt-5 text-center sm:mt-6">
          <h2
            className="
              text-[clamp(29px,8.3vw,38px)]
              font-semibold
              leading-[1.08]
              tracking-[-0.035em]

              sm:text-[clamp(36px,5.5vw,44px)]

              lg:text-[clamp(40px,4.8vw,46px)]
              lg:font-medium
              lg:leading-[0.98]
              lg:tracking-[-0.05em]
            "
          >
            <span className="friction-title block">
              <SplitText
                text="Distraction never"
                charClassName="text-white lg:text-[#555555]"
              />{" "}
              <br className="lg:hidden" />
              <SplitText
                text="quits."
                charClassName="text-white lg:text-[#555555]"
              />
            </span>

            <span className="block">
              <span className="friction-second-line">
                <SplitText
                  text="So we built"
                  charClassName="text-white lg:text-[#4c4c4c]"
                />
              </span>{" "}
              <br className="lg:hidden" />
              <span className="friction-highlight">
                <SplitText
                  text="something that does."
                  charClassName="text-[#a875ff] lg:text-[#4c4c4c]"
                />
              </span>
            </span>
          </h2>

          {/* DESCRIPTION */}

          <p
            className="
              friction-description
              mx-auto
              mt-4
              max-w-[335px]
              text-[12.5px]
              leading-[1.55]

              sm:mt-5
              sm:max-w-[520px]
              sm:text-[13.5px]

              lg:max-w-[610px]
              lg:text-[12px]
              lg:leading-[1.6]
            "
          >
            <SplitText
              text="Most apps are engineered to keep your thumb moving. Lume is engineered to give you a real reason to put it down."
              charClassName="text-white/75 lg:text-[#3f3f3f]"
            />
          </p>
        </div>

        {/* =====================================================
            COMPARISON
        ===================================================== */}

        <div
          className="
            relative
            mt-8

            grid
            w-full
            max-w-[920px]

            grid-cols-[1fr_auto_1fr]

            items-center

            gap-2

            sm:mt-10
            sm:gap-6

            lg:mt-12
            lg:gap-12
          "
        >
          {/* =================================================
              LEFT SIDE
          ================================================= */}

          <div
            className="
              flex
              flex-col
              items-center
              justify-center
            "
          >
            {/* LABEL */}

            <div className="mb-3.5 text-center sm:mb-4">
              <p
                className="
                  text-[9.5px]
                  font-medium
                  uppercase
                  tracking-[0.22em]
                  text-white/55

                  sm:text-[10px]
                  lg:text-[8px]
                  lg:text-white/40
                "
              >
                Most Apps
              </p>

              <p
                className="
                  mt-1
                  text-[13.5px]
                  font-semibold
                  text-white

                  sm:text-[15px]
                  lg:text-[11px]
                  lg:font-medium
                "
              >
                Easy to bypass
              </p>
            </div>

            {/* LEFT VISUAL */}

            <div
              ref={leftPhoneRef}
              className="
                relative

                flex

                h-[235px]
                w-[124px]

                items-center
                justify-center

                max-[380px]:h-[210px]
                max-[380px]:w-[112px]

                max-[340px]:h-[190px]
                max-[340px]:w-[100px]

                sm:h-[285px]
                sm:w-[155px]

                lg:h-[390px]
                lg:w-[260px]
              "
            >
              <img
                src="/iPhone-feature.png"
                alt="Standard app blocking"
                className="
                  h-full
                  w-full

                  object-contain

                  select-none
                  drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]
                "
                draggable="false"
              />
            </div>

            {/* CAPTION (Desktop) */}

            <p
              className="
                mt-4
                hidden
                text-[9px]
                text-white/40
                lg:block
              "
            >
              A tap makes it disappear
            </p>
          </div>

          {/* =================================================
              VS
          ================================================= */}

          <div
            className="
              flex
              h-full
              min-w-[24px]
              items-center
              justify-center
              pt-10

              sm:min-w-[44px]
              lg:min-w-[70px]
              lg:pt-0
            "
          >
            <span
              className="
                font-serif
                text-[22px]
                italic
                text-[#b89aff]/85

                sm:text-[28px]
                lg:text-[34px]
                lg:text-white/90
              "
            >
              Vs
            </span>
          </div>

          {/* =================================================
              RIGHT SIDE
          ================================================= */}

          <div
            className="
              flex
              flex-col
              items-center
              justify-center
            "
          >
            {/* LABEL */}

            <div className="mb-3.5 text-center sm:mb-4">
              <p
                className="
                  text-[9.5px]
                  font-semibold
                  uppercase
                  tracking-[0.22em]
                  text-[#a875ff]

                  sm:text-[10px]
                  lg:text-[8px]
                "
              >
                Lume
              </p>

              <p
                className="
                  mt-1
                  text-[13.5px]
                  font-semibold
                  text-white

                  sm:text-[15px]
                  lg:text-[11px]
                  lg:font-medium
                "
              >
                Hard to ignore
              </p>
            </div>

            {/* RIGHT VISUAL */}

            <div
              ref={rightPhoneRef}
              className="
                relative

                flex

                h-[275px]
                w-[148px]

                items-center
                justify-center

                max-[380px]:h-[245px]
                max-[380px]:w-[132px]

                max-[340px]:h-[215px]
                max-[340px]:w-[116px]

                sm:h-[330px]
                sm:w-[190px]

                lg:h-[390px]
                lg:w-[260px]
              "
            >
              <img
                src="/videos/1000325641.gif"
                alt="Lume App"
                className="
                  h-full
                  w-full

                  object-contain

                  select-none

                  scale-[1.46]
                  max-sm:-translate-x-1
                  sm:scale-[1.52]
                  lg:scale-[1.58]
                  drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]
                "
                draggable="false"
              />
            </div>

            {/* CAPTION (Desktop) */}

            <p
              className="
                mt-4
                hidden
                text-[9px]
                text-white/40
                lg:block
              "
            >
              Only the card brings it back
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
