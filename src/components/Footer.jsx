
import React from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaArrowUp } from "react-icons/fa";
import {
  Rocket,
  Sparkles,
  ArrowUpRight,
  Code2,
  Globe2,
} from "lucide-react";

const projects = [
  {
    name: "Arabic Quranic Website",
    url: "https://quranicwebsite.vercel.app/",
  },
  {
    name: "Independence Day Website",
    url: "https://Independence-day-website-alpha.vercel.app/",
  },
  {
    name: "Restaurant Website",
    url: "https://restaurant-website-react-js3.vercel.app/",
  },
  {
    name: "Software Engineering Website",
    url: "https://softwareenginerhealthweb-9puq.vercel.app/",
  },
  {
    name: "Shopify E-commerce Website",
    url: "https://ecommerce-website-black-tau.vercel.app/",
  },
  {
    name: "Toyota Car Website",
    url: "https://car-animated-website-znk1.vercel.app/",
  },
];

const whatsappNumber = "923XXXXXXXXX";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="relative overflow-hidden border-t-2 border-orange-600 text-white"
      style={{
        backgroundColor: "#F59E0B",
        boxShadow: "0 -5px 25px rgba(245, 158, 11, 0.45)",
      }}
    >
      {/* Top Golden Glow */}
      <div
        className="absolute left-0 top-0 h-[3px] w-full bg-white/50"
        style={{
          boxShadow:
            "0 0 5px #F59E0B, 0 0 15px #F59E0B, 0 0 35px #F59E0B",
        }}
      />

      {/* Decorative Background Glows */}
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-orange-300/40 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-yellow-200/40 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[130px]" />

      {/* Animated Stars */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 35 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-white"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 23) % 100}%`,
              boxShadow: "0 0 8px #FFFFFF",
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [0.7, 1.5, 0.7],
            }}
            transition={{
              duration: 2 + (i % 3),
              repeat: Infinity,
              delay: i * 0.08,
            }}
          />
        ))}
      </div>

      {/* Footer Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-7 pt-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Digital Universe */}
          <div>
            <motion.a
              href="#home"
              whileHover={{ scale: 1.03 }}
              className="mb-6 inline-flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/50 bg-white/15">
                <Rocket className="h-6 w-6 text-orange-800" />
              </div>

              <div>
                <h2 className="text-2xl font-black tracking-wide text-white">
                  Digital Universe
                </h2>
                <p className="text-[10px] uppercase tracking-[3px] text-white">
                  Beyond Imagination
                </p>
              </div>
            </motion.a>

            <p className="max-w-xs text-sm leading-7 text-white">
              Creating modern digital experiences with creativity,
              innovation, and powerful web technologies.
            </p>

            <div className="mt-5 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-orange-900">
              <Sparkles size={15} />
              <span>Ideas Into Reality</span>
            </div>
          </div>

          {/* Explore Projects */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-lg font-bold text-white">
              <Code2 className="text-orange-900" size={19} />
              Explore Projects
            </h3>

            <ul className="space-y-3">
              {projects.map((project, index) => (
                <li key={index}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 text-sm text-white transition-all duration-300 hover:translate-x-1 hover:text-orange-900"
                  >
                    <span>{project.name}</span>

                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-orange-900 opacity-0 transition-all group-hover:opacity-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect With Me */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-lg font-bold text-white">
              <Globe2 className="text-orange-900" size={19} />
              Connect With Me
            </h3>

            <p className="mb-5 text-sm leading-7 text-white">
              Have a question or want to discuss something? Connect with me
              directly on WhatsApp.
            </p>

            <motion.a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-3 rounded-xl border border-green-700/30 bg-green-600 px-6 py-3 font-bold text-white shadow-lg shadow-green-900/20 transition-all hover:bg-green-700"
            >
              <FaWhatsapp size={22} />
              WhatsApp
              <ArrowUpRight size={17} />
            </motion.a>
          </div>

          {/* Creative Idea & Contact */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Have a Creative Idea?
            </h3>

            <p className="mb-5 text-sm leading-7 text-white">
              Let's build something meaningful together. Have a project,
              suggestion, or collaboration in mind? I'd love to hear from you.
            </p>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 border-b border-orange-900 pb-1 text-sm font-bold text-orange-900 transition-all hover:border-white hover:text-white"
            >
              Visit Contact Form
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-white/50" />

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white">
            © {currentYear}{" "}
            <span className="font-bold text-orange-900">
              Digital Universe
            </span>
            . All rights reserved.
          </p>

          <p className="text-xs tracking-wide text-white">
            Crafted with{" "}
            <span className="font-bold text-orange-900">creativity</span>
            {" "}& innovation.
          </p>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -4, scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/60 bg-blue-600 text-white transition-all hover:bg-orange-700"
          >
            <FaArrowUp size={17} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
