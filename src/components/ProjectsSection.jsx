
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  Sparkles,
  Code2,
  ExternalLink,
  ArrowUpRight,
  ShoppingCart,
  Car,
  Utensils,
  BookOpen,
  Flag,
  ChevronLeft,
  ChevronRight,
  Monitor,
} from "lucide-react";

const projects = [
  {
    id: 1,
    image: "./quran.png",
    title: "Arabic Quranic Website",
    description:
      "An AI-powered Arabic Quranic website that fetches Quranic verses and translations dynamically, providing a responsive and interactive platform to read and explore the Quran online.",
    link: "https://quranicwebsite.vercel.app/",
    color: "#38BDF8",
    category: "Islamic Website",
    icon: BookOpen,
  },
  {
    id: 2,
    image: "./inde.png",
    title: "Independence Day",
    description:
      "A vibrant Independence Day themed website showcasing patriotic design, animations, and responsive layouts to celebrate freedom and national pride across all devices.",
    link: "https://Independence-day-website-alpha.vercel.app/",
    color: "#22C55E",
    category: "Creative Website",
    icon: Flag,
  },
  {
    id: 3,
    image: "./food.png",
    title: "Restaurant Website",
    description:
      "A colorful and cartoon-style restaurant website featuring playful design, tasty food menus, and fun animations that create an engaging online dining experience.",
    link: "https://restaurant-website-react-js3.vercel.app/",
    color: "#F97316",
    category: "Food & Restaurant",
    icon: Utensils,
  },
  {
    id: 4,
    image: "./engineer.png",
    title: "Software Engineering Website",
    description:
      "A software house themed website highlighting software engineers, project workflows, modern development practices, services, team culture, and technologies.",
    link: "https://softwareenginerhealthweb-9puq.vercel.app/",
    color: "#3B82F6",
    category: "Software Development",
    icon: Code2,
  },
  {
    id: 5,
    image: "./eco.png",
    title: "Shopify E-commerce Website",
    description:
      "An e-commerce clothing store offering stylish outfits for all generations, with product catalogs, a shopping cart, and a secure responsive checkout experience.",
    link: "https://ecommerce-website-black-tau.vercel.app/",
    color: "#A855F7",
    category: "E-Commerce",
    icon: ShoppingCart,
  },
  {
    id: 6,
    image: "./car.png",
    title: "Toyota Car Website",
    description:
      "An animated Toyota company website showcasing modern car models, sleek design, and interactive features with responsive layouts.",
    link: "https://car-animated-website-znk1.vercel.app/",
    color: "#F59E0B",
    category: "Automotive",
    icon: Car,
  },
];

const stars = Array.from({ length: 90 }, (_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  delay: `${(i % 8) * 0.4}s`,
  duration: 2 + (i % 5),
  size: `${1 + (i % 3)}px`,
}));

function SpaceShip() {
  return (
    <motion.div
      className="absolute left-[-5%] top-[5%] z-20 w-[78%] max-w-[760px] sm:left-[1%] sm:top-[3%] sm:w-[65%] lg:left-0 lg:top-[4%] lg:w-[64%]"
      animate={{
        y: [0, -12, 0],
        rotate: [0, -0.8, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="relative">
        <motion.div
          className="absolute -left-[12%] top-[42%] z-0 flex items-center"
          animate={{
            opacity: [0.6, 1, 0.6],
            scaleX: [0.85, 1.2, 0.85],
          }}
          transition={{
            duration: 0.45,
            repeat: Infinity,
          }}
        >
          <div className="h-5 w-24 rounded-full bg-gradient-to-l from-orange-400 via-yellow-200 to-transparent blur-md sm:h-8 sm:w-40" />
          <div className="absolute left-0 h-3 w-20 rounded-full bg-gradient-to-l from-cyan-300 to-transparent blur-sm sm:h-5 sm:w-32" />
        </motion.div>

        <img
          src="/rocket.png"
          alt="Spaceship travelling through the universe"
          className="relative z-10 h-auto w-full object-contain drop-shadow-[0_0_25px_rgba(56,189,248,0.55)]"
        />

        <motion.div
          className="absolute -left-24 top-[48%] h-[2px] w-40 bg-gradient-to-l from-cyan-300/70 to-transparent sm:-left-40 sm:w-64"
          animate={{
            opacity: [0.2, 0.8, 0.2],
            scaleX: [0.7, 1.2, 0.7],
          }}
          transition={{
            duration: 1.3,
            repeat: Infinity,
          }}
        />
      </div>
    </motion.div>
  );
}

function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeProject = projects[activeIndex];
  const ActiveIcon = activeProject.icon;

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveIndex(
      (prev) => (prev - 1 + projects.length) % projects.length
    );
  };

  return (
    <section
      id="projects"
      className="relative isolate overflow-hidden bg-[#020713] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-10"
    >
      {/* BACKGROUND */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-blue-700/10 blur-[150px]" />

        <div className="absolute -left-40 top-[35%] h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="absolute -right-40 top-[45%] h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />

        {stars.map((star) => (
          <motion.span
            key={star.id}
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
              duration: star.duration,
              delay: Number.parseFloat(star.delay),
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* MAIN HEADING */}
      <div className="relative z-30 mx-auto mb-8 max-w-4xl text-center">
        <div className="mb-4 inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.3em] text-amber-300 sm:text-sm sm:tracking-[0.45em]">
          <span className="h-px w-6 bg-amber-400 sm:w-8" />
          <Sparkles size={15} />
          PROJECTS
          <Sparkles size={15} />
          <span className="h-px w-6 bg-amber-400 sm:w-8" />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-black tracking-tight sm:text-5xl md:text-6xl"
        >
          Explore Our{" "}
          <span className="bg-gradient-to-r from-yellow-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
            Universe
          </span>
        </motion.h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
          Discover our creative digital projects that are out of this world.
        </p>
      </div>

      {/* SPACE SCENE */}
      <div className="relative mx-auto max-w-[1450px] overflow-hidden rounded-[24px] border border-amber-400/15 bg-gradient-to-b from-[#06152c] via-[#031020] to-[#020713] shadow-[0_0_70px_rgba(245,158,11,0.07)] sm:rounded-[30px] lg:min-h-[780px]">

        {/* NEBULA BACKGROUND */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-purple-500/15 blur-[100px]" />
          <div className="absolute right-10 top-0 h-96 w-96 rounded-full bg-blue-500/15 blur-[100px]" />
          <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-500/5 blur-[100px]" />
        </div>

        {/* ROCKET */}
        <SpaceShip />

        {/* GOLDEN MOON */}
        <motion.div
          className="pointer-events-none absolute right-[5%] top-[8%] z-10 h-28 w-28 rounded-full sm:right-[8%] sm:top-[8%] sm:h-48 sm:w-48 lg:right-[17%] lg:top-[10%] lg:h-72 lg:w-72"
          animate={{
            y: [0, -8, 0],
            boxShadow: [
              "0 0 35px rgba(245,158,11,0.35), 0 0 70px rgba(245,158,11,0.15)",
              "0 0 65px rgba(245,158,11,0.55), 0 0 120px rgba(245,158,11,0.25)",
              "0 0 35px rgba(245,158,11,0.35), 0 0 70px rgba(245,158,11,0.15)",
            ],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            background:
              "radial-gradient(circle at 30% 25%, #FDE68A 0%, #F59E0B 28%, #D97706 55%, #92400E 78%, #451A03 100%)",
          }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white/35 via-transparent to-black/40" />
          <div className="absolute left-[20%] top-[28%] h-[12%] w-[12%] rounded-full bg-amber-900/20 blur-sm" />
          <div className="absolute right-[24%] top-[50%] h-[18%] w-[18%] rounded-full bg-amber-900/20 blur-sm" />
          <div className="absolute bottom-[20%] left-[42%] h-[9%] w-[9%] rounded-full bg-yellow-100/30 blur-sm" />
        </motion.div>

        {/* GOLDEN ORBIT */}
        <motion.div
          className="pointer-events-none absolute right-[1%] top-[5%] z-[5] h-20 w-40 rotate-[-18deg] rounded-[50%] border-[3px] border-amber-300/80 sm:right-[5%] sm:top-[5%] sm:h-32 sm:w-64 lg:right-[12%] lg:top-[6%] lg:h-44 lg:w-[370px]"
          animate={{
            rotate: [-18, -14, -18],
            opacity: [0.75, 1, 0.75],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            boxShadow:
              "0 0 12px rgba(245,158,11,0.65), inset 0 0 12px rgba(245,158,11,0.2)",
          }}
        />

        {/* MOBILE / TABLET INFORMATION */}
        <div className="relative z-30 grid grid-cols-1 gap-3 px-4 pb-2 pt-[220px] sm:grid-cols-3 sm:gap-4 sm:px-6 sm:pt-[270px] lg:hidden">
          <div className="flex items-center gap-3 rounded-xl border border-amber-300/20 bg-slate-950/85 p-3 backdrop-blur-md">
            <Rocket className="shrink-0 text-amber-300" size={22} />
            <div>
              <h3 className="text-xs font-bold text-amber-200 sm:text-sm">
                6 Amazing Projects
              </h3>
              <p className="mt-1 text-[10px] leading-4 text-slate-400 sm:text-xs">
                Six creative projects built with modern technologies.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-cyan-300/20 bg-slate-950/85 p-3 backdrop-blur-md">
            <Monitor className="shrink-0 text-cyan-300" size={22} />
            <div>
              <h3 className="text-xs font-bold text-cyan-200 sm:text-sm">
                Live Preview
              </h3>
              <p className="mt-1 text-[10px] leading-4 text-slate-400 sm:text-xs">
                Explore working websites directly.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl border border-purple-300/20 bg-slate-950/85 p-3 backdrop-blur-md">
            <Code2 className="shrink-0 text-purple-300" size={22} />
            <div>
              <h3 className="text-xs font-bold text-purple-200 sm:text-sm">
                Modern Design
              </h3>
              <p className="mt-1 text-[10px] leading-4 text-slate-400 sm:text-xs">
                Responsive and interactive experiences.
              </p>
            </div>
          </div>
        </div>

        {/* DESKTOP INFORMATION */}
        <div className="absolute right-[3%] top-[38%] z-30 hidden w-[23%] max-w-[270px] space-y-6 lg:block xl:top-[36%] xl:space-y-8">
          <div className="flex items-start gap-3">
            <div className="shrink-0 rounded-xl border border-amber-300/30 bg-amber-300/10 p-3 text-amber-300">
              <Rocket size={22} />
            </div>
            <div className="min-w-0">
              <h3 className="break-words text-sm font-bold leading-5 text-amber-300">
                6 Amazing Projects
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                Six creative projects built with modern web technologies.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="shrink-0 rounded-xl border border-cyan-300/30 bg-cyan-300/10 p-3 text-cyan-300">
              <ExternalLink size={22} />
            </div>
            <div className="min-w-0">
              <h3 className="break-words text-sm font-bold leading-5 text-cyan-300">
                Live Project Preview
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                Visit and explore the working websites directly.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="shrink-0 rounded-xl border border-purple-300/30 bg-purple-300/10 p-3 text-purple-300">
              <Code2 size={22} />
            </div>
            <div className="min-w-0">
              <h3 className="break-words text-sm font-bold leading-5 text-purple-300">
                Modern Web Design
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                Responsive layouts and interactive user experiences.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="shrink-0 rounded-xl border border-pink-300/30 bg-pink-300/10 p-3 text-pink-300">
              <Sparkles size={22} />
            </div>
            <div className="min-w-0">
              <h3 className="break-words text-sm font-bold leading-5 text-pink-300">
                Built with Passion
              </h3>
              <p className="mt-2 text-xs leading-6 text-slate-400">
                Every project crafted with creativity and dedication.
              </p>
            </div>
          </div>
        </div>

        {/* HOLOGRAPHIC PROJECT SCREEN */}
        <div className="relative z-30 mx-auto mt-7 w-[calc(100%-24px)] max-w-[590px] pb-7 sm:mt-8 sm:w-[calc(100%-48px)] lg:absolute lg:bottom-6 lg:left-[5%] lg:mt-0 lg:w-[58%] lg:max-w-[650px] lg:translate-x-0 lg:pb-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 25, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.97 }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              <div className="absolute -inset-3 rounded-3xl bg-cyan-400/20 blur-2xl" />

              <div className="relative rounded-2xl border border-cyan-300/70 bg-[#041323]/95 p-2 shadow-[0_0_25px_rgba(34,211,238,0.35)] backdrop-blur-xl sm:p-3">
                <div className="mb-2 flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                    <span className="text-[9px] font-bold tracking-[0.15em] text-cyan-200 sm:text-xs sm:tracking-[0.2em]">
                      PROJECT PREVIEW SYSTEM
                    </span>
                  </div>

                  <span className="text-[9px] tracking-widest text-slate-500">
                    0{activeProject.id} / 06
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-xl border border-cyan-300/30 bg-slate-900">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="h-[160px] w-full object-cover object-top sm:h-[210px] lg:h-[230px]"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020713]/70 via-transparent to-cyan-300/10" />

                  <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-3 py-1 backdrop-blur-md">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                    <span className="text-[9px] font-bold tracking-wider text-white">
                      LIVE PROJECT
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-between gap-3 px-2 py-3 sm:flex-row">
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="shrink-0 rounded-xl p-2"
                      style={{
                        backgroundColor: `${activeProject.color}20`,
                        color: activeProject.color,
                      }}
                    >
                      <ActiveIcon size={22} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="break-words text-sm font-bold text-white sm:text-base">
                        {activeProject.title}
                      </h3>
                      <p className="mt-1 text-[10px] text-slate-400 sm:text-xs">
                        {activeProject.category}
                      </p>
                    </div>
                  </div>

                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full border border-cyan-300/50 bg-cyan-400/10 px-4 py-2 text-xs font-bold text-cyan-200 transition hover:bg-cyan-400 hover:text-slate-950 sm:w-auto"
                  >
                    Live Site View
                    <ArrowUpRight size={15} />
                  </a>
                </div>

                <p className="px-2 pb-2 text-center text-[10px] leading-5 text-slate-400 sm:text-xs">
                  {activeProject.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* SLIDER CONTROLS */}
          <div className="mt-4 flex items-center justify-center gap-4 sm:gap-5">
            <button
              onClick={prevProject}
              aria-label="Previous project"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-300/60 bg-slate-950/80 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.2)] transition hover:bg-cyan-400 hover:text-slate-950"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="flex items-center gap-2">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${project.title}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-7 bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)]"
                      : "w-2.5 bg-cyan-400/60 hover:bg-cyan-200"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextProject}
              aria-label="Next project"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-cyan-300/60 bg-slate-950/80 text-cyan-200 shadow-[0_0_15px_rgba(34,211,238,0.2)] transition hover:bg-cyan-400 hover:text-slate-950"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>
      </div>

      {/* PROJECT COLLECTION */}
      <div className="relative z-10 mx-auto mt-16 max-w-[1450px] sm:mt-20">
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] text-amber-300 sm:text-xs sm:tracking-[0.35em]">
            <span className="h-px w-6 bg-amber-400 sm:w-8" />
            OUR PROJECT COLLECTION
            <span className="h-px w-6 bg-amber-400 sm:w-8" />
          </div>

          <h2 className="text-2xl font-black sm:text-4xl">
            Featured Web{" "}
            <span className="bg-gradient-to-r from-yellow-200 to-amber-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="mt-3 text-xs text-slate-400 sm:text-sm">
            Explore our work and discover different digital experiences.
          </p>
        </div>

        {/* RESPONSIVE PROJECT GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.08,
                }}
                whileHover={{ y: -7 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0b1a2e] to-[#030a15] p-3 transition duration-300 hover:border-cyan-300/50 hover:shadow-[0_0_25px_rgba(34,211,238,0.12)] sm:p-4"
              >
                <button
                  type="button"
                  onClick={() => {
                    setActiveIndex(index);
                    document
                      .getElementById("projects")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="relative block w-full overflow-hidden rounded-xl text-left"
                  aria-label={`Preview ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-48 w-full object-cover transition duration-700 group-hover:scale-110 sm:h-52"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  <span className="absolute left-3 top-3 rounded-md border border-white/20 bg-black/60 px-2 py-1 text-xs font-bold text-white">
                    0{project.id}
                  </span>

                  <span className="absolute bottom-3 right-3 rounded-full bg-black/60 p-2 text-white opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                    <Monitor size={17} />
                  </span>
                </button>

                <div className="mt-4 flex items-start gap-3">
                  <div
                    className="shrink-0 rounded-lg p-2.5"
                    style={{
                      backgroundColor: `${project.color}20`,
                      color: project.color,
                    }}
                  >
                    <ProjectIcon size={20} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold leading-6 text-white sm:text-base">
                      {project.title}
                    </h3>

                    <p
                      className="mt-1 text-xs font-medium"
                      style={{ color: project.color }}
                    >
                      {project.category}
                    </p>
                  </div>
                </div>

                <p className="mt-4 min-h-[72px] text-xs leading-6 text-slate-400 sm:text-sm">
                  {project.description}
                </p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/5 px-4 py-3 text-xs font-bold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400 hover:text-slate-950"
                >
                  Live Site View
                  <ArrowUpRight size={16} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* BOTTOM CTA */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto mt-14 max-w-3xl overflow-hidden rounded-3xl border border-amber-300/20 bg-gradient-to-r from-[#0c1b32] via-[#10172d] to-[#071426] px-5 py-8 text-center shadow-[0_0_45px_rgba(245,158,11,0.07)] sm:mt-16 sm:px-10 sm:py-9"
      >
        <div className="absolute -right-10 -top-16 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-300/30 bg-amber-300/10 text-amber-300">
            <Rocket size={27} />
          </div>

          <h3 className="text-xl font-black sm:text-3xl">
            Ready for the Next{" "}
            <span className="text-amber-300">Mission?</span>
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-xs leading-6 text-slate-400 sm:text-sm">
            Have an idea for your next digital project? Let's build something
            amazing together.
          </p>

          <a
            href="mailto:contact@example.com"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 px-6 py-3 text-xs font-black text-slate-950 shadow-lg shadow-amber-500/20 transition hover:scale-105 sm:px-7 sm:text-sm"
          >
            Let's Work Together
            <ArrowUpRight size={17} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default ProjectsSection;
