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
              end: "+=2700",
              pin: true,
              scrub: 1.4,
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
            { y: -16, ease: "none" },
            1.15
          );

          timeline.to(
            rightPhoneRef.current,
            { y: -16, ease: "none" },
            1.15
          );
        } else {
          /* =====================================================
             MOBILE & TABLET: PINNED TIMELINE (MATCHES DESKTOP)
          ===================================================== */
          gsap.set(titleChars, { color: "#555555" });
          gsap.set(secondLineChars, { color: "#4c4c4c" });
          gsap.set(highlightChars, { color: "#4c4c4c" });
          gsap.set(descriptionChars, { color: "#3f3f3f" });

          gsap.set(leftPhoneRef.current, {
            opacity: 0,
            x: -48,
            y: 48,
            rotate: -6,
            scale: 0.92,
            transformOrigin: "center bottom",
          });

          gsap.set(rightPhoneRef.current, {
            opacity: 0,
            x: 48,
            y: 48,
            rotate: 6,
            scale: 0.92,
            transformOrigin: "center bottom",
          });

          const mobileTextTl = gsap.timeline({ paused: true });

          mobileTextTl
            .to(
              titleChars,
              {
                color: "#ffffff",
                stagger: { each: 0.025, from: "start" },
                duration: 0.65,
                ease: "power2.out",
              },
              0
            )
            .to(
              secondLineChars,
              {
                color: "#ffffff",
                stagger: { each: 0.025, from: "start" },
                duration: 0.6,
                ease: "power2.out",
              },
              0.3
            )
            .to(
              highlightChars,
              {
                color: "#a875ff",
                stagger: { each: 0.028, from: "start" },
                duration: 0.65,
                ease: "power2.out",
              },
              0.48
            )
            .to(
              descriptionChars,
              {
                color: "#a1a1aa",
                stagger: { each: 0.005, from: "start" },
                duration: 0.55,
                ease: "power2.out",
              },
              0.62
            );

          let textActive = false;

          const mobilePhonesTl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 35%",
              end: "bottom bottom",
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate(self) {
                const next = self.progress >= 0.12;
                if (next !== textActive) {
                  textActive = next;
                  if (next) {
                    mobileTextTl.play();
                  } else {
                    mobileTextTl.reverse();
                  }
                }
              },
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
                duration: 0.55,
                ease: "power3.out",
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
                duration: 0.55,
                ease: "power3.out",
              },
              0.08
            )
            .to(
              [leftPhoneRef.current, rightPhoneRef.current],
              {
                y: -12,
                duration: 0.3,
                ease: "none",
              },
              0.55
            )
            .to(
              [leftPhoneRef.current, rightPhoneRef.current],
              {
                y: -12,
                duration: 0.15,
                ease: "none",
              },
              0.85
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
        h-[300svh]
        w-full
        bg-[#040208]
        text-white

        lg:h-auto
        lg:min-h-screen
        lg:overflow-hidden
      "
    >
      <div className="max-lg:sticky max-lg:top-0 max-lg:h-[100lvh] max-lg:min-h-[560px] max-lg:w-full max-lg:overflow-hidden max-lg:[transform:translate3d(0,0,0)] lg:contents">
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
          h-full
          w-full
          max-w-[1500px]
          flex-col
          items-center
          justify-center
          px-5
          pt-[68px]
          pb-6

          sm:px-8
          sm:pt-20
          sm:pb-8

          lg:min-h-screen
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
              text-[clamp(23px,6.3vw,34px)]
              font-semibold
              leading-[1.1]
              tracking-[-0.035em]

              sm:text-[clamp(32px,5vw,42px)]

              lg:text-[clamp(40px,4.8vw,46px)]
              lg:font-medium
              lg:leading-[0.98]
              lg:tracking-[-0.05em]
            "
          >
            <span className="friction-title block">
              <SplitText
                text="Distraction never quits."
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
              mt-3.5
              max-w-[360px]
              text-[11.5px]
              leading-[1.5]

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

            items-start

            gap-3

            sm:mt-10
            sm:gap-6

            lg:mt-12
            lg:items-center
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

                h-[245px]
                w-[144px]

                items-center
                justify-center

                max-[380px]:h-[214px]
                max-[380px]:w-[126px]

                max-[340px]:h-[192px]
                max-[340px]:w-[114px]

                sm:h-[295px]
                sm:w-[172px]

                lg:h-[390px]
                lg:w-[228px]
              "
            >
              <img
                src="/iPhone-feature.png"
                alt="Standard app blocking"
                className="
                  h-full
                  w-full
                  scale-[1.012]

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
              relative
              z-10
              flex
              h-full
              min-w-[28px]
              items-center
              justify-center
              pt-12

              sm:min-w-[44px]
              sm:pt-14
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

                h-[245px]
                w-[144px]

                items-center
                justify-center

                max-[380px]:h-[214px]
                max-[380px]:w-[126px]

                max-[340px]:h-[192px]
                max-[340px]:w-[114px]

                sm:h-[295px]
                sm:w-[172px]

                lg:h-[390px]
                lg:w-[228px]
              "
            >
              <img
                src="/images/feature/second.png"
                alt="Lume App"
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
              Only the card brings it back
            </p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
