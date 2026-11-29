
import React from "react";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";
import {
  ShoppingCart,
  Car,
  Utensils,
  BookOpen,
  Code2,
  Globe,
  Sparkles,
  Rocket,
  Monitor,
  Database,
  Zap,
  ArrowRight,
  ExternalLink,
  Flag,
  BriefcaseBusiness,
  Palette,
} from "lucide-react";

const stars = Array.from({ length: 75 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  top: `${(i * 53 + 7) % 100}%`,
  size: i % 4 === 0 ? 3 : 2,
  delay: (i % 8) * 0.4,
}));

const projectCategories = [
  {
    title: "Quran Website",
    icon: BookOpen,
    color: "#38BDF8",
    bg: "rgba(56,189,248,0.10)",
    border: "rgba(56,189,248,0.35)",
  },
  {
    title: "E-Commerce Website",
    icon: ShoppingCart,
    color: "#F59E0B",
    bg: "rgba(245,158,11,0.10)",
    border: "rgba(245,158,11,0.35)",
  },
  {
    title: "Car Website",
    icon: Car,
    color: "#1D4ED8",
    bg: "rgba(29,78,216,0.14)",
    border: "rgba(59,130,246,0.40)",
  },
  {
    title: "Food Website",
    icon: Utensils,
    color: "#EF4444",
    bg: "rgba(239,68,68,0.10)",
    border: "rgba(239,68,68,0.35)",
  },
  {
    title: "API Integration",
    icon: Database,
    color: "#0ee932",
    bg: "rgba(14, 233, 113, 0.1)",
    border: "rgba(14, 233, 61, 0.35)",
  },
  {
    title: "React Animation",
    icon: Palette,
    color: "#C084FC",
    bg: "rgba(192,132,252,0.10)",
    border: "rgba(192,132,252,0.35)",
  },
  {
    title: "Software Engineer",
    icon: BriefcaseBusiness,
    color: "#3B82F6",
    bg: "rgba(59,130,246,0.12)",
    border: "rgba(59,130,246,0.38)",
  },
  {
    title: "Pakistan Independence",
    icon: Flag,
    color: "#22C55E",
    bg: "rgba(34,197,94,0.10)",
    border: "rgba(34,197,94,0.35)",
    flag: true,
  },
];

const floatingIcons = [
  {
    icon: ShoppingCart,
    label: "E-Commerce",
    color: "#F59E0B",
    position: "top-[5%] left-[2%] sm:left-[5%]",
  },
  {
    icon: BookOpen,
    label: "Quran Website",
    color: "#38BDF8",
    position: "top-[5%] right-[2%] sm:right-[5%]",
  },
  {
    icon: Monitor,
    label: "Software Website",
    color: "#3B82F6",
    position: "bottom-[10%] left-[1%] sm:left-[4%]",
  },
  {
    icon: Flag,
    label: "14 August",
    color: "#22C55E",
    position: "bottom-[10%] right-[1%] sm:right-[4%]",
  },
  {
    icon: Car,
    label: "Car Website",
    color: "#1D4ED8",
    position: "top-[43%] left-[-1%]",
  },
  {
    icon: Utensils,
    label: "Food Website",
    color: "#EF4444",
    position: "top-[43%] right-[-1%]",
  },
];

const Home = () => {
  return (
    <section
      id="home"
      className="
        relative w-full min-h-screen
        overflow-hidden
        bg-[#020202] text-white
        flex items-center
        pt-28 pb-16
        lg:pt-28 lg:pb-12
        px-5 sm:px-8 lg:px-10 xl:px-16
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute inset-0 pointer-events-none
          bg-[radial-gradient(ellipse_at_75%_50%,rgba(56,189,248,0.12),transparent_45%),radial-gradient(ellipse_at_15%_20%,rgba(245,158,11,0.09),transparent_40%)]
        "
      />

      {/* BACKGROUND STARS */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full bg-white"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [0.15, 1, 0.15],
              scale: [0.7, 1.5, 0.7],
            }}
            transition={{
              duration: 2 + (index % 4),
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* GOLDEN PARTICLES */}
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="
            absolute w-1.5 h-1.5 rounded-full
            bg-[#F59E0B]
            shadow-[0_0_12px_#F59E0B]
            pointer-events-none
          "
          style={{
            left: `${(i * 19 + 5) % 100}%`,
            top: `${(i * 31 + 12) % 100}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 4 + (i % 3),
            repeat: Infinity,
            delay: i * 0.3,
          }}
        />
      ))}

      {/* MAIN CONTENT */}
      <div
        className="
          relative z-10
          max-w-7xl mx-auto w-full
          grid grid-cols-1 lg:grid-cols-2
          items-center
          gap-12 lg:gap-8 xl:gap-10
        "
      >
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ x: -70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="w-full text-center sm:mt-8 lg:text-left lg:mt-10"
        >
          {/* GOLDEN BADGE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="
              inline-flex items-center justify-center gap-4
              px-5 py-2.5 mb-6
              rounded-full
              border border-white
              bg-gradient-to-r from-[#F59E0B] to-[#D97706]
              text-white
              text-xs sm:text-sm
              font-extrabold tracking-[2px]
              shadow-[0_0_22px_rgba(245,158,11,0.35)]
            "
          >
            <Sparkles size={16} />
            EXPLORE OUR DIGITAL UNIVERSE
          </motion.div>

          {/* PREMIUM MERRIWEATHER MAIN HEADING */}
          <h1
            className="
              font-['Merriweather']
              font-medium
              leading-[1.4]
              tracking-tight
              mb-5
            "
          >
            <span
              className="
                block
                text-white
                text-3xl sm:text-4xl
                lg:text-3xl xl:text-4xl
                font-medium
                font-['Merriweather']
              "
            >
              Explore Our
            </span>

            <span
              className="
                block mt-3
                text-3xl sm:text-4xl
                lg:text-[38px] xl:text-[44px]
                font-medium
                font-['Merriweather']
                tracking-tight
                bg-gradient-to-r
                from-orange-600 via-amber-600 to-[#F59E0B]
                bg-clip-text text-transparent
                drop-shadow-[0_0_18px_rgba(245,158,11,0.18)]
              "
            >
              Creative Websites
            </span>

            <span
              className="
                block mt-3
                text-2xl sm:text-3xl
                lg:text-[28px] xl:text-3xl
                font-medium
                font-['Merriweather']
                tracking-tight
                text-sky-400
              "
            >
              & Digital Projects
            </span>
          </h1>

          {/* TYPING ANIMATION */}
          <div
            className="
              text-lg sm:text-xl
              lg:text-lg xl:text-xl
              font-extrabold
              text-purple-500
              mb-5
              min-h-[34px]
            "
          >
            <ReactTyped
              strings={[
                "Creative Digital Experiences ✨",
                "React API Integration Websites ⚡",
                "Interactive React Animation Websites 🚀",
                "Software Engineer Websites 💻",
                "Pakistan Independence Day Websites 🇵🇰",
                "Modern E-Commerce Websites 🛒",
              ]}
              typeSpeed={45}
              backSpeed={25}
              loop
            />
          </div>

          {/* DESCRIPTION */}
          <p
            className="
              max-w-xl mx-auto lg:mx-0
              text-gray-300
              text-sm sm:text-base
              leading-[1.8]
              mb-6
            "
          >
            Explore our collection of creative, responsive, and
            fully deployed websites. From Software Engineer
            portfolio websites and Pakistan Independence Day
            celebrations to Quran websites, e-commerce stores,
            car websites, and food & restaurant platforms.
            We also create React API integration websites and
            interactive websites with engaging animations.
            Every project delivers a complete digital experience.
          </p>

          {/* WEBSITE CATEGORY CARDS */}
          <div
            className="
              grid grid-cols-2
              sm:grid-cols-2
              gap-3
              mb-7
              max-w-xl mx-auto lg:mx-0
            "
          >
            {projectCategories.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.08 }}
                  whileHover={{
                    y: -5,
                    scale: 1.025,
                    boxShadow: `0 0 20px ${item.border}`,
                  }}
                  className="
                    flex items-center gap-3
                    min-h-[58px]
                    p-2.5 sm:p-3
                    rounded-xl
                    border
                    text-left
                    transition-all duration-300
                  "
                  style={{
                    backgroundColor: item.bg,
                    borderColor: item.border,
                  }}
                >
                  <div
                    className="
                      w-10 h-10 shrink-0
                      rounded-lg
                      flex items-center justify-center
                    "
                    style={{
                      backgroundColor: item.bg,
                      color: item.color,
                    }}
                  >
                    {item.flag ? (
                      <span className="text-2xl">🇵🇰</span>
                    ) : (
                      <Icon size={23} />
                    )}
                  </div>

                  <span
                    className="
                      text-xs sm:text-sm
                      font-bold leading-snug
                    "
                    style={{ color: item.color }}
                  >
                    {item.title}
                  </span>
                </motion.div>
              );
            })}
          </div>

          {/* ACTION BUTTONS */}
          <div
            className="
              flex flex-wrap
              justify-center lg:justify-start
              gap-4
            "
          >
            {/* ORANGE EXPLORE BUTTON */}
            <motion.a
              href="#projects"
              whileHover={{
                scale: 1.06,
                boxShadow: "0 0 28px rgba(234,88,12,0.55)",
              }}
              whileTap={{ scale: 0.95 }}
              className="
                inline-flex items-center justify-center gap-3
                px-7 py-3.5
                rounded-full
                bg-gradient-to-r
                from-[#F59E0B] to-[#EA580C]
                text-white
                font-bold text-sm sm:text-base
                shadow-[0_0_18px_rgba(234,88,12,0.25)]
                transition-all duration-300
              "
            >
              <Rocket size={19} />
              Explore Projects
              <ArrowRight size={18} />
            </motion.a>

            {/* BLUE CONTACT BUTTON */}
            <motion.a
              href="#contact"
              whileHover={{
                scale: 1.06,
                boxShadow: "0 0 28px rgba(37,99,235,0.55)",
              }}
              whileTap={{ scale: 0.95 }}
              className="
                inline-flex items-center justify-center gap-3
                px-7 py-3.5
                rounded-full
                bg-gradient-to-r
                from-[#2563EB] to-[#1D4ED8]
                border border-blue-400/40
                text-white
                font-bold text-sm sm:text-base
                shadow-[0_0_18px_rgba(37,99,235,0.25)]
                transition-all duration-300
              "
            >
              <ExternalLink size={18} />
              Contact Me
            </motion.a>
          </div>
        </motion.div>

        {/* RIGHT UNIVERSE ANIMATION */}
        <motion.div
          initial={{ x: 70, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="
            relative
            flex items-center justify-center
            min-h-[460px] sm:min-h-[550px]
            w-full max-w-[600px]
            mx-auto
            lg:scale-90 xl:scale-100
          "
        >
          {/* OUTER GLOW */}
          <div
            className="
              absolute
              w-[280px] h-[280px]
              sm:w-[420px] sm:h-[420px]
              rounded-full
              bg-sky-400/10
              blur-[90px]
            "
          />

          {/* ORBIT 1 */}
          <motion.div
            className="
              absolute
              w-[270px] h-[270px]
              sm:w-[420px] sm:h-[420px]
              rounded-full
              border border-sky-400/30
            "
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div
              className="
                absolute top-[12%] left-[15%]
                w-3 h-3 rounded-full
                bg-sky-400
                shadow-[0_0_20px_#38BDF8]
              "
            />
          </motion.div>

          {/* ORBIT 2 */}
          <motion.div
            className="
              absolute
              w-[220px] h-[220px]
              sm:w-[340px] sm:h-[340px]
              rounded-full
              border border-blue-500/50
            "
            animate={{ rotate: -360 }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            <div
              className="
                absolute right-[10%] top-[25%]
                w-3 h-3 rounded-full
                bg-blue-500
                shadow-[0_0_18px_#2563EB]
              "
            />
          </motion.div>

          {/* ORBIT 3 */}
          <motion.div
            className="
              absolute
              w-[330px] h-[170px]
              sm:w-[500px] sm:h-[250px]
              rounded-[50%]
              border border-purple-500/40
            "
            animate={{ rotate: 360 }}
            transition={{
              duration: 40,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          {/* CENTRAL GOLDEN PLANET */}
          <motion.div
            className="
              relative z-10
              w-36 h-36
              sm:w-60 sm:h-60
              rounded-full
              flex items-center justify-center
              bg-gradient-to-br
              from-[#FFF1A8]
              via-[#F59E0B]
              to-[#7C3F08]
              border border-[#FCD34D]/70
            "
            animate={{
              scale: [1, 1.045, 1],
              boxShadow: [
                "0 0 30px rgba(245,158,11,0.4)",
                "0 0 65px rgba(245,158,11,0.7)",
                "0 0 30px rgba(245,158,11,0.4)",
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div
              className="
                absolute inset-2 rounded-full
                border border-white/30
                bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.5),transparent_35%),radial-gradient(circle_at_70%_75%,rgba(0,0,0,0.35),transparent_50%)]
              "
            />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 18,
                repeat: Infinity,
                ease: "linear",
              }}
              className="relative z-10"
            >
              <Globe
                size={85}
                className="
                  text-[#FFF8DB]
                  drop-shadow-[0_0_18px_rgba(255,255,255,0.8)]
                  sm:w-28 sm:h-28
                "
                strokeWidth={1}
              />
            </motion.div>
          </motion.div>

          {/* PAKISTAN FLAG */}
          <motion.div
            className="
              absolute z-30
              top-[21%] right-[7%]
              sm:top-[20%] sm:right-[10%]
              flex items-center gap-2
              px-3 py-2
              rounded-xl
              border border-green-400/40
              bg-[#07130D]/90
              backdrop-blur-md
              shadow-[0_0_20px_rgba(34,197,94,0.2)]
            "
            animate={{ y: [-8, 8, -8] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <span className="text-2xl">🇵🇰</span>
            <span className="text-xs text-white font-bold">
              Pakistan
            </span>
          </motion.div>

          {/* FLOATING PROJECT ICONS */}
          {floatingIcons.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                className={`
                  absolute z-20
                  ${item.position}
                  flex flex-col items-center justify-center
                  gap-2
                  w-[88px] sm:w-[108px]
                  min-h-[88px] sm:min-h-[100px]
                  p-2.5 sm:p-3
                  rounded-2xl
                  border border-white/15
                  bg-[#080808]/95
                  backdrop-blur-xl
                  shadow-[0_0_22px_rgba(56,189,248,0.12)]
                `}
                animate={{
                  y: [0, -10, 0],
                  scale: [1, 1.025, 1],
                }}
                transition={{
                  duration: 4 + index * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.25,
                }}
                whileHover={{
                  scale: 1.1,
                  borderColor: item.color,
                }}
              >
                <Icon
                  size={25}
                  style={{ color: item.color }}
                />

                <span
                  className="
                    text-[9px] sm:text-[11px]
                    text-white font-semibold
                    text-center leading-tight
                  "
                >
                  {item.label}
                </span>
              </motion.div>
            );
          })}

          {/* FLOATING CODE ICON */}
          <motion.div
            className="
              absolute top-[7%] right-[22%]
              text-sky-400
            "
            animate={{
              y: [-10, 10, -10],
              rotate: [0, 15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
          >
            <Code2 size={34} />
          </motion.div>

          {/* FLOATING DATABASE */}
          <motion.div
            className="
              absolute bottom-[7%] left-[25%]
              text-sky-400
            "
            animate={{
              y: [10, -10, 10],
              rotate: [0, -15, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
          >
            <Database size={32} />
          </motion.div>

          {/* FLOATING ZAP */}
          <motion.div
            className="
              absolute top-[48%] right-[3%]
              text-sky-400
            "
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
          >
            <Zap size={28} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Home;
