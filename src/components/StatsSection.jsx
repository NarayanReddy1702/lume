import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StatsSection() {
  const sectionRef = useRef(null);
  const focusTextRef = useRef(null);

  useLayoutEffect(() => {
    if (!sectionRef.current || !focusTextRef.current) return;

    const mm = gsap.matchMedia(sectionRef);
    mm.add("(min-width: 1024px)", () => {
      gsap.fromTo(
        focusTextRef.current,
        { color: "#a4a4b5" },
        {
          color: "#7c3aed",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "top 25%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white px-5 py-6 text-[#111118] sm:px-8 sm:py-8 lg:px-10 lg:py-8"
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
            <h2 className="mx-auto max-w-[900px] text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111118] sm:text-[42px] lg:text-[52px]">
              Small changes.{" "}
              <span ref={focusTextRef} className="block text-[#7c3aed] lg:inline">
                Measurable focus.
              </span>
            </h2>
            <p className="mx-auto mt-2.5 max-w-[350px] text-[13.5px] leading-[1.48] text-[#5c5c6b] sm:mt-3 sm:max-w-[660px] sm:text-[16px] lg:text-[17px]">
              Lume turns everyday moments of distraction into intentional choices, helping you protect time, build consistency, and stay present.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative mt-5 mx-auto max-w-[540px] lg:max-w-none overflow-hidden rounded-[20px] border border-[#e6e7f0] bg-white px-5 py-6 shadow-[0_14px_44px_rgba(30,24,60,0.06)] sm:mt-6 sm:px-10 sm:py-8 lg:mt-7 lg:py-9"
        >
          <div className="pointer-events-none absolute inset-x-8 top-0 h-full max-w-[780px] bg-[linear-gradient(to_right,rgba(226,231,240,0.72)_1px,transparent_1px),linear-gradient(to_bottom,rgba(226,231,240,0.6)_1px,transparent_1px)] bg-[size:84px_84px] opacity-55" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white via-white/80 to-white" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[radial-gradient(ellipse_95%_65%_at_50%_100%,rgba(139,92,246,0.14),transparent_72%)]" />

          <div className="relative mx-auto max-w-[620px] text-center">
            <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#efe6ff] text-[#7c3aed]">
              <Clock size={21} strokeWidth={2} />
            </div>

            <h3 className="text-[22px] font-bold leading-[1.18] tracking-[-0.03em] text-[#111118] sm:text-[34px] lg:text-[42px]">
              The average person spends over{" "}
              <span className="text-[#7c3aed]">a decade</span>{" "}
              of their life looking at a screen.
            </h3>
            <p className="mt-2.5 text-[13.5px] leading-[1.48] text-[#5c5c6b] sm:mt-3 sm:text-[15px]">
              See what your own number looks like — and what you could get back.
            </p>
            <Link
              to="/calculator"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7e2ef7] to-[#6823e8] px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_rgba(124,58,237,0.34)] transition hover:brightness-110 sm:mt-6 sm:px-8 sm:py-3.5 sm:text-[14px]"
            >
              <span>Calculate your focus numbers</span>
              <ArrowRight size={15} strokeWidth={2.2} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
