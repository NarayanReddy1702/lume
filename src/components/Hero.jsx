import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import FocusImpactCard from "./FocusimpactCard.jsx";
import AvailableNowBadges from "./Availablenowbadges.jsx";

export default function Hero() {
  return (
    <div id="home">
      {/* =====================================================
          MOBILE VERSION
      ====================================================== */}
      <section
        className="
          relative
          block
          min-h-[100svh]
          overflow-x-hidden
          overflow-y-visible
          bg-[#040208]
          px-5
          pt-20
          pb-10
          sm:px-8
          sm:pt-24
          sm:pb-12

          lg:hidden
        "
      >
        {/* CURVED HORIZON BACKDROP BEHIND PHONE */}
        <div
          className="
            pointer-events-none
            absolute
            inset-x-0
            top-[140px]
            h-[580px]
            bg-cover
            bg-bottom
            bg-no-repeat
            sm:top-[160px]
            sm:h-[680px]
          "
          style={{
            backgroundImage: "url('/bg.png')",
          }}
        >
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#040208] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#040208] via-[#040208]/75 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[540px]">
          {/* FOCUS MODE PILL */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-3.5"
          >
            <span
              className="
                inline-flex
                items-center
                gap-1.5
                rounded-full
                border
                border-[#8b5cf6]/50
                bg-[#170c30]/75
                px-3.5
                py-1
                text-[11px]
                font-medium
                text-white/90
                shadow-[0_0_20px_rgba(139,92,246,0.28)]
              "
            >
              <Zap size={12} className="fill-[#a875ff] text-[#a875ff]" />
              <span>Focus Mode</span>
            </span>
          </motion.div>

          {/* TITLE */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative z-30"
          >
            <h1
              className="
                font-display
                text-[46px]
                font-semibold
                leading-[0.98]
                tracking-[-0.03em]
                text-white

                sm:text-[54px]
                max-[390px]:text-[41px]
                max-[350px]:text-[36px]
              "
            >
              Block
              <br />
              Distractions
            </h1>

            <p
              className="
                mt-2.5
                font-display
                text-[28px]
                italic
                leading-none
                text-[#a875ff]

                sm:text-[34px]
                max-[390px]:text-[25px]
                max-[350px]:text-[22px]
              "
            >
              Build focus
            </p>
          </motion.div>

          {/* DESCRIPTION */}
          <motion.p
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.1,
            }}
            className="
              relative
              z-30
              mt-3.5
              sm:mt-4
              max-w-[360px]
              sm:max-w-[440px]
              text-left
              text-[13.5px]
              sm:text-[15px]
              leading-[1.5]
              text-white/70

              max-[380px]:text-[13px]
            "
          >
            Outlast the noise of your feed. Deck Lume gives your apps somewhere
            better to be.
          </motion.p>

          {/* =================================================
              GIF PHONE
          ================================================== */}
          <div
            className="
              relative
              z-10
              mt-2
              sm:mt-3
              flex
              w-full
              justify-center
            "
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: 0.9,
                delay: 0.15,
                ease: "easeOut",
              }}
              className="relative z-10 flex w-full max-w-[360px] justify-center overflow-hidden sm:max-w-[420px]"
            >
              <img
                src="https://res.cloudinary.com/ddd5on1pw/image/upload/v1797060091/1000325641.gif"
                alt="Lume App Preview"
                className="
                  -mt-[36%]
                  -mb-[26%]
                  h-auto
                  w-full
                  object-contain
                "
              />
            </motion.div>
          </div>

          {/* AVAILABLE NOW */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.5,
              ease: "easeOut",
            }}
            className="
              relative
              z-30
              mx-auto
              mt-2
              sm:mt-3
              flex
              w-full
              max-w-[540px]
              justify-center
            "
          >
            <AvailableNowBadges />
          </motion.div>

          {/* FOCUS IMPACT */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: 0.7,
              ease: "easeOut",
            }}
            className="
              relative
              z-30
              mx-auto
              mt-3.5
              sm:mt-4
              flex
              w-full
              max-w-[540px]
              justify-center
            "
          >
            <FocusImpactCard />
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          DESKTOP VERSION
      ====================================================== */}
      <section
        className="
          relative
          hidden
          h-[100svh]
          min-h-[680px]
          max-h-[980px]
          overflow-hidden
          bg-cover
          bg-center
          bg-no-repeat
          px-6
          py-0

          lg:block
        "
        style={{
          backgroundImage: "url('/bg.png')",
        }}
      >
        <div className="relative mx-auto h-full max-w-7xl">
          <div className="absolute left-0 right-0 top-[22%] z-30 flex items-start justify-between gap-10">
            {/* LEFT TITLE */}
            <motion.div
              initial={{
                opacity: 0,
                x: -30,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.8,
              }}
              className="max-w-xs lg:max-w-sm"
            >
              <h1 className="font-display text-[52px] font-semibold leading-[1.03] lg:text-6xl">
                Block
                <br />
                Distractions
              </h1>

              <p className="mt-2 font-display text-[34px] italic text-lume-lilac/90 lg:text-4xl">
                Build focus
              </p>
            </motion.div>

            {/* RIGHT DESCRIPTION */}
            <motion.p
              initial={{
                opacity: 0,
                x: 30,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.1,
              }}
              className="
                mt-2
                max-w-[300px]
                text-right
                text-sm
                text-white/40
                lg:max-w-[340px]
              "
            >
              Outlast the noise of your feed. Deck lume gives your apps
              somewhere better to be.
            </motion.p>
          </div>

          {/* =================================================
              PHONE + FLOATING CARDS
          ================================================== */}
          <div className="absolute inset-x-0 bottom-0 top-[10%] flex justify-center">
            {/* GIF PHONE */}
            <motion.div
              initial={{
                opacity: 0,
                y: 36,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                y: -12,
                scale: 1,
              }}
              transition={{
                duration: 0.9,
                delay: 0.15,
                ease: "easeOut",
              }}
              className="relative z-10"
            >
              <img
                src="https://res.cloudinary.com/ddd5on1pw/image/upload/v1797060091/1000325641.gif"
                alt="Lume App Preview"
                className="
                  h-auto
                  max-h-[93svh]
                  w-[410px]
                  lg:w-[580px]
                  xl:w-[630px]
                  2xl:w-[680px]
                  object-contain
                "
              />


            </motion.div>

            {/* AVAILABLE NOW */}
            <div className="absolute bottom-8 left-0 z-20 scale-90 lg:scale-100 xl:-left-6">
              <AvailableNowBadges />
            </div>

            {/* FOCUS IMPACT */}
            <div className="absolute bottom-14 right-2 z-20 scale-90 lg:right-4 lg:scale-100 xl:-right-6">
              <FocusImpactCard />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
