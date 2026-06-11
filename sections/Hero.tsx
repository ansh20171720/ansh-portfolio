"use client";

import { profile } from "@/data/profile";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="
      relative
      min-h-screen
      flex
      items-center
      justify-center
      overflow-hidden
      px-6
      "
    >
      {/* Background Glow */}
      <div
        className="
        absolute
        top-1/2
        left-1/2
        -translate-x-1/2
        -translate-y-1/2
        w-150
        h-150
        rounded-full
        bg-cyan-500/10
        blur-[120px]
        pointer-events-none
        "
      />

      <div
        className="
        absolute
        top-20
        right-20
        w-72
        h-72
        rounded-full
        bg-violet-500/10
        blur-[100px]
        pointer-events-none
        "
      />

      {/* Hero Content */}
      <motion.div
        initial={{
          opacity: 0,
          y: 50,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
        className="
        relative
        z-10
        text-center
        max-w-5xl
        "
      >
        <p
          className="
          text-cyan-400
          uppercase
          tracking-[0.3em]
          mb-4
          "
        >
          Hello, I'm
        </p>

        <h1
          className="
          text-5xl
          md:text-7xl
          lg:text-8xl
          font-bold
          leading-tight
          "
        >
          {profile.name}
        </h1>

        <div className="mt-6 min-h-17.5">
          <TypeAnimation
            sequence={[
              "Data Engineer",
              1500,
              "Full Stack Developer",
              1500,
              "Prompt Engineer",
              1500,
              "DevOps Enthusiast",
              1500,
              "Data Analyst",
              1500,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="
            text-2xl
            md:text-4xl
            font-semibold
            bg-linear-to-r
            from-cyan-400
            via-violet-400
            to-green-400
            bg-clip-text
            text-transparent
            "
          />
        </div>

        <p
          className="
          mt-8
          text-slate-400
          text-lg
          md:text-xl
          max-w-3xl
          mx-auto
          leading-relaxed
          "
        >
          Data Engineer specializing in Azure, AWS,
          Databricks, ETL Pipelines, Cloud Migration,
          Analytics Platforms, Full Stack Development,
          DevOps and AI-Powered Solutions.
        </p>

        <div
          className="
          mt-10
          flex
          flex-col
          sm:flex-row
          justify-center
          gap-5
          "
        >
          <a
            href="#projects"
            className="
            px-8
            py-4
            rounded-full
            bg-cyan-500
            text-black
            font-semibold
            transition-all
            duration-300
            hover:scale-105
            hover:shadow-[0_0_25px_#00D4FF]
            "
          >
            View Work
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            className="
            px-8
            py-4
            rounded-full
            border
            border-white/20
            backdrop-blur-md
            hover:border-cyan-400
            hover:text-cyan-400
            transition-all
            duration-300
            "
          >
            Download Resume
          </a>
        </div>

        {/* Quick Stats */}
        <div
          className="
          mt-16
          grid
          grid-cols-2
          md:grid-cols-4
          gap-8
          "
        >
          <div>
            <h3 className="text-3xl font-bold text-cyan-400">
              2.5+
            </h3>
            <p className="text-slate-400 mt-2">
              Years Experience
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-cyan-400">
              15+
            </h3>
            <p className="text-slate-400 mt-2">
              Projects
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-cyan-400">
              10+
            </h3>
            <p className="text-slate-400 mt-2">
              Technologies
            </p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-cyan-400">
              2
            </h3>
            <p className="text-slate-400 mt-2">
              Industry Awards
            </p>
          </div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <div
        className="
        absolute
        bottom-8
        left-1/2
        -translate-x-1/2
        animate-bounce
        "
      >
        <div
          className="
          w-6
          h-10
          rounded-full
          border
          border-cyan-400
          flex
          justify-center
          "
        >
          <div
            className="
            w-1
            h-3
            mt-2
            bg-cyan-400
            rounded-full
            "
          />
        </div>
      </div>
    </section>
  );
}