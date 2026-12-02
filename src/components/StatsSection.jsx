import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StatsSection() {
  const sectionRef = useRef(null);
  const focusTextRef = useRef(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !focusTextRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(focusTextRef.current, {
        color: "#373741",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "top 25%",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white px-4 py-6 text-[#373741] sm:px-8 sm:py-9 lg:px-10 lg:py-14"
    >
      <div className="mx-auto max-w-[1120px]">
        <div className="flex justify-center">

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-center"
          >
            <h2 className="mx-auto max-w-[900px] text-[27px] font-semibold leading-[1.06] tracking-[-0.035em] sm:text-[42px] lg:text-[52px]">
              Small changes.{" "}
              <span ref={focusTextRef} className="text-[#a4a4b5]">
                Measurable focus.
              </span>
            </h2>
            <p className="mx-auto mt-2 max-w-[680px] text-[13.5px] leading-[1.5] text-[#696c7c] sm:mt-3 sm:text-[16px] lg:text-[17px]">
              Lume turns everyday moments of distraction into intentional choices, helping you protect time, build consistency, and stay present.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mt-5 overflow-hidden rounded-[16px] border border-[#ebeef5] bg-white px-4 py-6 shadow-[0_14px_44px_rgba(34,34,48,0.05)] sm:mt-8 sm:rounded-[18px] sm:px-10 sm:py-10 lg:mt-11 lg:py-14"
        >
          <div className="pointer-events-none absolute inset-x-8 top-0 h-full max-w-[780px] bg-[linear-gradient(to_right,rgba(226,231,240,0.72)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,231,240,0.6)_1px,transparent_1px)] bg-[size:84px_84px] opacity-55" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white" />

          <div className="relative mx-auto max-w-[620px] text-center">
            <h3 className="text-[22px] font-semibold leading-[1.16] tracking-[-0.03em] text-[#1d1759] sm:text-[34px] lg:text-[42px]">
              The average person spends over a decade of their life looking at a screen.
            </h3>
            <p className="mt-2 text-[13px] leading-[1.5] text-[#6f7280] sm:mt-3 sm:text-[15px]">
              See what your own number looks like - and what you could get back.
            </p>
            <Link
              to="/calculator"
              className="mt-4 inline-flex rounded-full bg-[#efe2ff] px-6 py-2.5 text-[13px] font-medium text-[#8a39ff] transition hover:bg-[#e7d2ff] sm:mt-6 sm:px-8 sm:py-3 sm:text-[14px]"
            >
              Calculate your focus numbers
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
