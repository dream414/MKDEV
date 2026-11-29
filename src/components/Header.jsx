
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaEnvelope,
} from "react-icons/fa";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const colorAnimation = {
    duration: 4,
    repeat: Infinity,
    ease: "linear",
    times: [0, 0.5, 0.5, 1],
  };

  return (
    <header
      className={`
        fixed top-0 left-0 w-full z-50
        px-5 sm:px-8 lg:px-14 py-4
        transition-all duration-500 ease-in-out
        ${
          isScrolled
            ? "bg-[rgba(245,158,11,0.12)] backdrop-blur-2xl border-b border-white/15 shadow-[0_5px_25px_rgba(0,0,0,0.08)]"
            : "bg-[#F59E0B] shadow-[0_5px_30px_rgba(245,158,11,0.35)]"
        }
      `}
    >
      <div className="flex items-center justify-between">
        {/* Website Heading */}
        <div className="relative">
          <h1
            className="
              font-['Merriweather']
              text-lg sm:text-xl lg:text-2xl
              font-medium tracking-tight
              text-white
              drop-shadow-[0_2px_5px_rgba(0,0,0,0.35)]
            "
          >
            Creative Digital Projects
          </h1>

          <div className="h-[2px] mt-1 w-full bg-white rounded-full" />
        </div>

        {/* Desktop Contact Button */}
        <div className="hidden md:block">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.96 }}
            className="
              relative overflow-hidden
              flex items-center gap-2
              px-7 py-3 rounded-full
              text-white font-semibold
              border border-white/50
              shadow-lg
            "
          >
            {/* Blue Background */}
            <motion.span
              className="absolute inset-0 bg-blue-700"
              animate={{ opacity: [1, 1, 0, 0] }}
              transition={colorAnimation}
            />

            {/* Orange Background */}
            <motion.span
              className="absolute inset-0 bg-orange-600"
              animate={{ opacity: [0, 0, 1, 1] }}
              transition={colorAnimation}
            />

            <span className="relative z-10 flex items-center gap-2">
              <FaEnvelope />
              Contact Me
            </span>
          </motion.a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="
            md:hidden text-white text-2xl
            p-2 rounded-lg
            hover:bg-white/20
            transition-colors duration-300
          "
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="
              md:hidden overflow-hidden
              mt-4 p-4 rounded-xl
              bg-[#F59E0B]/90
              backdrop-blur-xl
              border border-white/30
              shadow-xl
            "
          >
            <motion.a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              whileTap={{ scale: 0.96 }}
              className="
                relative overflow-hidden
                flex items-center justify-center gap-2
                w-full py-3 rounded-lg
                text-white font-semibold
                border border-white/40
              "
            >
              <motion.span
                className="absolute inset-0 bg-blue-700"
                animate={{ opacity: [1, 1, 0, 0] }}
                transition={colorAnimation}
              />

              <motion.span
                className="absolute inset-0 bg-orange-600"
                animate={{ opacity: [0, 0, 1, 1] }}
                transition={colorAnimation}
              />

              <span className="relative z-10 flex items-center gap-2">
                <FaEnvelope />
                Contact Me
              </span>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
