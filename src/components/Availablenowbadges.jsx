import React from "react";
import { Star } from "lucide-react";
import { FaApple } from "react-icons/fa";

const PlayIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-[25px] w-[25px] shrink-0"
  >
    <path
      d="
        M3.6 2.8
        c-.35.3-.55.75-.55 1.28
        v15.85
        c0 .53.2.98.55 1.28
        l.09.07
        8.88-8.88
        v-.2
        L3.69 2.72
        l-.09.08z
      "
      fill="#00d9ff"
    />

    <path
      d="
        M15.5 15.35
        12.48 12.33
        v-.2
        l3.02-3.02
        .07.04
        3.58 2.04
        c1.02.58 1.02 1.53 0 2.11
        l-3.58 2.04
        -.07.01z
      "
      fill="#ffd900"
    />

    <path
      d="
        M15.57 15.31
        12.48 12.23
        3.6 21.11
        c.33.35.87.39 1.48.05
        l10.49-5.85
      "
      fill="#ff3333"
    />

    <path
      d="
        M15.57 9.15
        5.08 3.3
        c-.61-.34-1.15-.3-1.48.05
        l8.88 8.88
        3.09-3.08z
      "
      fill="#00f076"
    />
  </svg>
);

const AvailableNowBadges = () => {
  return (
    <div
      className="
        relative
        w-full
        rounded-[20px]
        border
        border-white/[0.12]
        bg-[#111015]/90
        backdrop-blur-xl
        px-4
        py-4
        shadow-[0_20px_60px_rgba(0,0,0,0.45)]
        sm:px-5
        sm:py-5
        lg:w-[300px]
        lg:rounded-[24px]
        lg:border-white/[0.10]
        lg:bg-[#111013]
        lg:backdrop-blur-none
        lg:px-[24px]
        lg:py-[22px]
        lg:shadow-[0_20px_60px_rgba(0,0,0,0.35)]
      "
    >
      <p
        className="
          text-center
          text-[12px]
          font-medium
          text-white/75
          lg:text-left
          lg:text-[14px]
          lg:text-white/50
        "
      >
        Available now
      </p>

      {/* STORE BUTTONS */}
      <div className="mt-3.5 grid grid-cols-2 gap-2.5 lg:mt-[17px] lg:flex lg:gap-[11px]">
        {/* APP STORE */}
        <a
          href="#"
          className="
            flex
            h-[48px]
            min-w-0
            items-center
            justify-center
            rounded-[11px]
            border
            border-white/[0.10]
            bg-black/90
            px-2.5
            transition
            duration-300
            hover:border-white/25
            lg:h-[53px]
            lg:flex-1
            lg:justify-start
            lg:border-white/[0.08]
            lg:bg-black
            lg:px-[10px]
          "
        >
          {/* REAL APPLE ICON */}
          <FaApple
            className="
              mr-2
              shrink-0
              text-[22px]
              text-white
              lg:mr-[8px]
              lg:text-[25px]
            "
          />

          <span className="flex min-w-0 flex-col text-left">
            <span
              className="
                whitespace-nowrap
                text-[7.5px]
                font-normal
                leading-none
                text-white/70
                lg:text-[8px]
              "
            >
              Download on the
            </span>

            <span
              className="
                mt-[3px]
                whitespace-nowrap
                text-[12px]
                font-semibold
                leading-none
                tracking-[-0.3px]
                text-white
                sm:text-[13px]
              "
            >
              App Store
            </span>
          </span>
        </a>

        {/* GOOGLE PLAY */}
        <a
          href="#"
          className="
            flex
            h-[48px]
            min-w-0
            items-center
            justify-center
            rounded-[11px]
            border
            border-white/[0.10]
            bg-black/90
            px-2.5
            transition
            duration-300
            hover:border-white/25
            lg:h-[53px]
            lg:flex-1
            lg:justify-start
            lg:border-white/[0.08]
            lg:bg-black
            lg:px-[10px]
          "
        >
          <PlayIcon />

          <span className="ml-2 flex min-w-0 flex-col text-left lg:ml-[8px]">
            <span
              className="
                whitespace-nowrap
                text-[7.5px]
                font-normal
                uppercase
                leading-none
                tracking-[0.3px]
                text-white/70
                lg:text-[8px]
              "
            >
              GET IT ON
            </span>

            <span
              className="
                mt-[3px]
                whitespace-nowrap
                text-[12px]
                font-semibold
                leading-none
                tracking-[-0.3px]
                text-white
                sm:text-[13px]
              "
            >
              Google Play
            </span>
          </span>
        </a>
      </div>

      {/* RATING */}
      <div className="mt-3.5 flex items-center justify-center lg:mt-[17px] lg:justify-start">
        <div className="flex items-center gap-[1.5px]">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="
                h-[15px]
                w-[15px]
                fill-amber-400
                text-amber-400
                lg:h-[17px]
                lg:w-[17px]
              "
            />
          ))}
        </div>

        <span
          className="
            ml-2
            text-[12px]
            font-semibold
            text-white
            lg:ml-[8px]
            lg:text-[13px]
          "
        >
          4.8
        </span>

        <span
          className="
            ml-1.5
            whitespace-nowrap
            text-[12px]
            text-white/50
            lg:ml-[7px]
            lg:text-[13px]
            lg:text-white/30
          "
        >
          (150K+ ratings)
        </span>
      </div>
    </div>
  );
};

export default AvailableNowBadges;