import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

function App() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false); // ✅ Loading state add

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponse("");

    try {
      // ✅ Formspree endpoint
      const res = await axios.post(
        "https://formspree.io/f/xzzjgnge",
        formData,
        {
          headers: {
            "Accept": "application/json",
            "Content-Type": "application/json", // ✅ Required
          },
        }
      );

      if (res.data.ok || res.status === 200) {
        setResponse("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setResponse("⚠️ Something went wrong. Please try again.");
      }
    } catch (err) {
      if (err.response) {
        setResponse("❌ Error: " + err.response.data.error);
      } else {
        setResponse("❌ Network Error: " + err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
   <div
  id="contact"
  className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black p-6"
>
  {/* Background Effects */}
  <div className="absolute inset-0 pointer-events-none overflow-hidden">

    {/* Golden Glowing Effects */}
    <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-amber-500/20 blur-[130px]" />

    <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-orange-500/20 blur-[130px]" />

    <div className="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[120px]" />

    {/* Animated Golden Sprinkles */}
    {Array.from({ length: 65 }).map((_, i) => (
      <motion.span
        key={i}
        className="absolute rounded-full bg-amber-300"
        style={{
          width: i % 4 === 0 ? "4px" : "2px",
          height: i % 4 === 0 ? "4px" : "2px",
          left: `${(i * 37) % 100}%`,
          top: `${(i * 23) % 100}%`,
          boxShadow: "0 0 8px #F59E0B, 0 0 15px #F59E0B",
        }}
        animate={{
          opacity: [0.15, 1, 0.15],
          scale: [0.5, 1.5, 0.5],
          y: [0, -15, 0],
        }}
        transition={{
          duration: 2 + (i % 4),
          repeat: Infinity,
          delay: i * 0.08,
        }}
      />
    ))}

    {/* Floating Golden Rockets */}
    {[
      { top: "12%", left: "8%", rotate: -35, size: 38 },
      { top: "22%", right: "10%", rotate: 35, size: 32 },
      { bottom: "18%", left: "12%", rotate: -45, size: 34 },
      { bottom: "12%", right: "9%", rotate: 35, size: 40 },
    ].map((rocket, i) => (
      <motion.div
        key={i}
        className="absolute text-amber-400"
        style={{
          top: rocket.top,
          left: rocket.left,
          right: rocket.right,
          bottom: rocket.bottom,
          filter: "drop-shadow(0 0 12px #F59E0B)",
        }}
        animate={{
          y: [0, -18, 0],
          x: [0, 8, 0],
          rotate: [
            rocket.rotate - 5,
            rocket.rotate + 5,
            rocket.rotate - 5,
          ],
        }}
        transition={{
          duration: 4 + i,
          repeat: Infinity,
          ease: "easeInOut",
          delay: i * 0.5,
        }}
      >
        <Rocket size={rocket.size} strokeWidth={1.7} />
      </motion.div>
    ))}

    {/* Shooting Star */}
    <motion.div
      className="absolute h-[2px] w-28 bg-gradient-to-r from-transparent via-yellow-300 to-transparent"
      style={{ top: "30%", left: "-15%", rotate: "-25deg" }}
      animate={{
        x: ["0vw", "120vw"],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        repeatDelay: 3,
      }}
    />
  </div>
      <motion.div
        className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 ring-5 ring-black transition"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{
  boxShadow:
    "0 0 20px rgba(245,158,11,0.35), 0 0 45px rgba(245,158,11,0.15)",
}}
      >
        <motion.h2
          className="text-3xl text-amber-600 font-bold text-center text-gray-800 mb-6"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          ✨ Contact Us
        </motion.h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <motion.input
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-3 border border-amber-600 text-black rounded-xl outline-none focus:ring-2 focus:ring-pink-500 transition"
            whileFocus={{ scale: 1.02 }}
          />
          <motion.input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-3 border border-amber-600 text-black rounded-xl outline-none focus:ring-2 focus:ring-purple-500 transition"
            whileFocus={{ scale: 1.02 }}
          />
          <motion.textarea
            name="message"
            placeholder="Write Your Message..."
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full p-3 border border-amber-600 text-black rounded-xl outline-none focus:ring-2 focus:ring-red-400 transition min-h-[120px]"
            whileFocus={{ scale: 1.02 }}
          ></motion.textarea>

          <motion.button
            type="submit"
            disabled={loading} // ✅ disable when loading
            className={`w-full py-3 rounded-xl shadow-lg font-semibold cursor-pointer transition 
              ${
                loading
                  ? "bg-gray-400 text-white"
                  : "bg-gradient-to-r from-amber-500 to-amber-600 text-white hover:opacity-70"
              }`}
            whileHover={!loading ? { scale: 1.05 } : {}}
            whileTap={!loading ? { scale: 0.95 } : {}}
          >
            {loading ? "⏳ Sending..." : "🚀 Submit"}
          </motion.button>
        </form>

        {response && (
          <motion.p
            className={`mt-4 text-center font-semibold ${
              response.startsWith("✅")
                ? "text-green-600"
                : response.startsWith("⚠️")
                ? "text-yellow-600"
                : "text-red-600"
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {response}
          </motion.p>
        )}
      </motion.div>
    </div>
    
  );
}

export default App;
