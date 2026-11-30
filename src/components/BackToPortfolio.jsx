
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Rocket,
  Sparkles,
  Star,
} from "lucide-react";

const BackToPortfolio = () => {

  const handleBack = () => {
    const previousWebsite = document.referrer;

    if (previousWebsite) {
      try {
        const previousURL = new URL(previousWebsite);

        if (previousURL.origin !== window.location.origin) {
          window.location.href = previousWebsite;
          return;
        }
      } catch (error) {
        console.error("Invalid previous URL", error);
      }
    }

    if (window.history.length > 1) {
      window.history.back();
    }
  };

  // Same color animation as Header Contact Button
  const colorAnimation = {
    duration: 4,
    repeat: Infinity,
    ease: "linear",
    times: [0, 0.5, 0.5, 1],
  };

  return (
    <section className="
      relative w-full min-h-[280px]
      flex items-center justify-center
      overflow-hidden
      bg-black
      px-5 py-16
      isolate
    ">

      {/* Background Rocket Decorations */}

      <motion.div
        className="absolute top-8 left-[10%] text-blue-500/40"
        animate={{ y: [0, -15, 0], rotate: [-12, 0, -12] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Rocket size={55} />
      </motion.div>

      <motion.div
        className="absolute bottom-8 right-[12%] text-orange-500/50"
        animate={{ y: [0, -20, 0], rotate: [10, -5, 10] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        <Rocket size={65} />
      </motion.div>

      <motion.div
        className="absolute top-10 right-[25%] text-orange-400/50"
        animate={{ y: [0, 12, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 3.5, repeat: Infinity }}
      >
        <Rocket size={35} />
      </motion.div>

      {/* Background Stars */}

      <motion.div
        className="absolute top-[25%] left-[30%] text-yellow-400"
        animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.3, 0.8] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <Sparkles size={25} />
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] left-[18%] text-blue-400"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <Star size={22} />
      </motion.div>

      <motion.div
        className="absolute top-[20%] right-[35%] text-orange-400"
        animate={{ opacity: [0.2, 1, 0.2] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Sparkles size={24} />
      </motion.div>


      {/* Animated Gradient Border */}

      <motion.div
        className="
          relative z-10
          w-full max-w-[440px]
          p-[3px]
          rounded-4xl
        "
        style={{
          background:
            "linear-gradient(90deg, #ff6900, #0066ff, #ff6900)",
          backgroundSize: "200% 200%",
        }}
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear",
        }}
      >

        {/* Main Back Button */}

        <motion.button
          type="button"
          onClick={handleBack}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="
            relative overflow-hidden
            w-full min-h-[85px]
            flex items-center justify-center
            gap-3 sm:gap-4
            px-4 sm:px-6
            rounded-[30px]
            text-white
            font-extrabold
            text-lg sm:text-2xl
            tracking-wide
            border-2 border-yellow-400
            shadow-[0_0_22px_rgba(250,204,21,0.35)]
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

          {/* Button Content */}

          <span className="
            relative z-10
            flex items-center justify-center
            gap-3 sm:gap-4
          ">
            <ArrowLeft
              size={30}
              strokeWidth={3}
            />

            BACK TO MY PORTFOLIO
          </span>

        </motion.button>

      </motion.div>

    </section>
  );
};

export default BackToPortfolio;
