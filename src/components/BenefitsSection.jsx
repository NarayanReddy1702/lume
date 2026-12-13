import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, Zap } from "lucide-react";

const BENEFITS = [
  {
    id: "focus",
    label: "Intentional Living",
    icon: "✣",
    image: "/images/benefits/benefit1.png",
    title: "Be here. Not everywhere.",
    subtitle: "",
    description:
      "Put the phone down and give the people, places, and moments in front of you your full attention.",
    points: [
      "Better conversations",
      "Fewer “just one second” moments",
      "More memories worth keeping",
    ],
  },

  {
    id: "mindful",
    label: "Control",
    icon: "☯",
    image: "/images/benefits/benefit2.png",
    title: "Choose. Don’t react.",
    subtitle: "",
    description:
      "Your attention shouldn’t belong to whatever notification appears next. Lume gives you the friction to make the choice yourself.",
    points: [
      "Interrupt impulsive scrolling",
      "Make intentional choices",
      "Stay in control of your attention",
    ],
  },

  {
    id: "sleep",
    label: "Sleep",
    icon: "◔",
    image: "/images/benefits/benefit3.png",
    title: "Put the day down.",
    subtitle: "",
    description:
      "Your brain doesn’t need another scroll before bed. Lume helps you create a real boundary between your screen and your sleep.",
    points: [
      "Wind down without endless scrolling",
      "Keep your phone out of the bedroom routine",
      "Wake up feeling more rested",
    ],
  },

  {
    id: "presence",
    label: "Presence",
    icon: "◒",
    image: "/images/benefits/benefit4.png",
    title: "Make time for your life.",
    subtitle: "",
    description:
      "Reclaimed time only matters when you do something meaningful with it. Lume helps you turn empty scrolling hours into things you actually care about.",
    points: [
      "Read more",
      "Learn something new",
      "Make something real",
    ],
  },
];

export default function BenefitsSection() {
  const [activeTab, setActiveTab] = useState(0);

  const activeBenefit = BENEFITS[activeTab];

  const handleTabChange = (index) => {
    if (index === activeTab) return;

    setActiveTab(index);
  };

  return (
    <section
      id="benefits"
      className="
        relative
        w-full
        overflow-hidden
        bg-[#040208]
        text-white
        lg:min-h-screen
      "
    >
      {/* Subtle purple atmospheric arcs */}
      <div className="pointer-events-none absolute -right-24 top-0 h-[340px] w-[340px] rounded-full bg-[#7c3aed]/18 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 h-[280px] w-[520px] -translate-x-1/2 rounded-full bg-[#7c3aed]/16 blur-[110px]" />

      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-[1200px]
          px-5
          pt-24
          pb-14
          sm:px-8
          sm:pt-28
          sm:pb-16
          md:px-10
          md:pt-28
          md:pb-20
        "
      >
        {/* =================================================
            HEADER
        ================================================= */}

        <div className="flex flex-col items-center text-center">
          {/* LABEL */}

          <span
            className="
              inline-flex
              items-center
              justify-center
              rounded-full
              border
              border-[#a855f7]/90
              bg-gradient-to-r
              from-[#3b1578]/85
              via-[#260e52]/90
              to-[#3b1578]/85
              px-6
              py-2
              text-[13px]
              font-semibold
              tracking-wide
              text-white
              shadow-[0_0_26px_rgba(168,85,247,0.55),inset_0_0_16px_rgba(168,85,247,0.32)]
              sm:px-7
              sm:py-2.5
              sm:text-[13.5px]
              md:border-[#a855f7]/90
              md:px-6
              md:py-2
              md:text-[12px]
            "
          >
            Benefits
          </span>

          {/* TITLE */}

          <h2
            className="
              mt-5
              max-w-[330px]
              text-[34px]
              font-semibold
              leading-[1.06]
              tracking-[-0.035em]
              text-white
              sm:max-w-[540px]
              sm:text-[38px]
              md:max-w-[650px]
              md:text-[clamp(36px,4vw,40px)]
              md:font-medium
              md:leading-[0.95]
              md:tracking-[-0.04em]
            "
          >
            One card. More time for
            <br className="hidden sm:inline" />
            {" "}
            <span className="text-[#9D5CFF]">what matters.</span>
          </h2>

          {/* DESCRIPTION */}

          <p
            className="
              mt-4
              max-w-[340px]
              text-[13.5px]
              leading-[1.55]
              text-white/60
              sm:max-w-[520px]
              sm:text-[14px]
              md:max-w-[570px]
              md:text-[11px]
              md:leading-[1.6]
              md:text-white/45
            "
          >
            Lume helps you spend less time fighting
            distraction and more time being present,
            productive, and in control.
          </p>
        </div>

        {/* =================================================
            TABS
        ================================================= */}

        {/* MOBILE TABS (<md): Active white pill + 3-column divided row */}
        <div className="mt-7 flex flex-col items-center md:hidden">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3 text-[14px] font-semibold text-[#111118] shadow-[0_10px_30px_rgba(255,255,255,0.16)]"
          >
            <span className="text-[16px] leading-none">{activeBenefit.icon}</span>
            <span>{activeBenefit.label}</span>
          </button>

          <div className="mt-5 flex w-full max-w-[390px] items-center justify-center divide-x divide-white/15">
            {BENEFITS.map((benefit, index) => {
              if (index === activeTab) return null;

              return (
                <button
                  key={benefit.id}
                  type="button"
                  onClick={() => handleTabChange(index)}
                  className="flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-3 py-1 text-[12px] font-medium text-white/75 transition-colors hover:text-white max-[375px]:px-2 max-[375px]:text-[11px]"
                >
                  <span className="text-[13px] opacity-85">{benefit.icon}</span>
                  <span>{benefit.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* DESKTOP TABS (>=md) */}
        <div
          className="
            mx-auto
            hidden
            md:mt-12
            md:flex
            md:flex-wrap
            md:items-center
            md:justify-center
            md:gap-7
          "
        >
          {BENEFITS.map((benefit, index) => {
            const isActive = activeTab === index;

            return (
              <button
                key={benefit.id}
                type="button"
                onClick={() =>
                  handleTabChange(index)
                }
                className={`
                  group
                  flex
                  items-center
                  gap-2
                  rounded-[11px]
                  py-3
                  text-[13px]
                  font-normal
                  transition-all
                  duration-300
                  ${
                    isActive
                      ? "bg-white px-4 text-black shadow-[0_10px_30px_rgba(255,255,255,0.08)]"
                      : "bg-transparent px-4 text-white hover:bg-white/5"
                  }
                `}
              >
                <span
                  className={`
                    text-[17px]
                    transition-transform
                    duration-300
                    ${
                      isActive
                        ? "scale-110"
                        : "opacity-80"
                    }
                  `}
                >
                  {benefit.icon}
                </span>

                <span>{benefit.label}</span>
              </button>
            );
          })}
        </div>

        {/* =================================================
            CONTENT
        ================================================= */}

        <div
          className="
            mt-7
            grid
            items-center
            gap-7
            sm:mt-8
            sm:gap-8
            md:grid-cols-[1fr_0.9fr]
            md:gap-14
          "
        >
          {/* =================================================
              IMAGE
          ================================================= */}

          <div
            className="
              relative
              h-[225px]
              overflow-hidden
              rounded-[18px]
              border
              border-white/10
              bg-[#171717]
              sm:h-[290px]
              md:h-[350px]
              md:rounded-[12px]
              md:border-0
            "
          >
            {/* STACKED PRELOADED IMAGES WITH SMOOTH CROSS-FADE */}
            {BENEFITS.map((benefit, index) => {
              const isActive = activeTab === index;
              return (
                <img
                  key={benefit.id}
                  src={benefit.image}
                  alt={benefit.title}
                  className={`
                    absolute
                    inset-0
                    h-full
                    w-full
                    object-cover
                    transition-all
                    duration-500
                    ease-out
                    ${
                      isActive
                        ? "opacity-100 scale-100 z-10"
                        : "opacity-0 scale-[1.03] z-0 pointer-events-none"
                    }
                  `}
                />
              );
            })}

            {/* DARK OVERLAY */}
            <div
              className="
                pointer-events-none
                absolute
                inset-0
                z-20
                bg-gradient-to-r
                from-black/10
                via-transparent
                to-black/20
              "
            />

            {/* PURPLE GLOW */}
            <div
              className="
                pointer-events-none
                absolute
                -bottom-20
                -left-20
                z-20
                h-[180px]
                w-[180px]
                rounded-full
                bg-purple-600/10
                blur-[80px]
              "
            />
          </div>

          {/* =================================================
              TEXT CONTENT
          ================================================= */}

          <div className="mx-auto min-h-0 max-w-[430px] text-center md:mx-0 md:min-h-[260px] md:text-left">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBenefit.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {/* TITLE */}
                <h3
                  className="
                    text-[26px]
                    font-bold
                    tracking-[-0.025em]
                    sm:text-[28px]
                    md:text-[30px]
                    md:font-medium
                  "
                >
                  {activeBenefit.title}
                </h3>

                {/* SUBTITLE */}
                {activeBenefit.subtitle && (
                  <p
                    className="
                      mt-1
                      text-[13px]
                      text-white/75
                      md:text-[12px]
                    "
                  >
                    {activeBenefit.subtitle}
                  </p>
                )}

                {/* DESCRIPTION */}
                <p
                  className="
                    mx-auto
                    mt-3
                    max-w-[340px]
                    text-[13.5px]
                    leading-[1.55]
                    text-white/60
                    md:mx-0
                    md:mt-5
                    md:max-w-none
                    md:text-[12px]
                    md:leading-[1.6]
                    md:text-white/40
                  "
                >
                  {activeBenefit.description}
                </p>

                {/* POINTS */}
                <div className="mx-auto mt-6 flex w-fit max-w-[330px] flex-col gap-3.5 text-left md:mx-0 md:mt-6 md:w-full md:max-w-none md:gap-2.5">
                  {activeBenefit.points.map((point, pointIndex) => {
                    const PointIcon = [Zap, Check, Sparkles][pointIndex % 3];
                    return (
                      <div
                        key={point}
                        className="
                          flex
                          items-center
                          gap-3
                          md:gap-2
                        "
                      >
                        {/* PURPLE CHECK */}
                        <span
                          className="
                            flex
                            h-6
                            w-6
                            shrink-0
                            items-center
                            justify-center
                            rounded-full
                            bg-gradient-to-br
                            from-[#9d5cff]
                            to-[#7137ff]
                            text-white
                            shadow-[0_0_16px_rgba(124,58,237,0.45)]
                            md:h-[13px]
                            md:w-[13px]
                            md:bg-[#7137ff]
                            md:bg-none
                            md:shadow-none
                          "
                        >
                          <PointIcon size={12} strokeWidth={2.3} className="md:hidden" />
                          <span className="hidden text-[8px] md:inline">✓</span>
                        </span>

                        <span
                          className="
                            text-[14px]
                            font-medium
                            leading-snug
                            text-white/90
                            md:text-[10px]
                            md:font-normal
                            md:text-white/85
                          "
                        >
                          {point}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
