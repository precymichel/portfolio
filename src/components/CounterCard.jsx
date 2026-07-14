import { motion } from "framer-motion";

function CounterCard({ icon, number, title, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -15,
        scale: 1.05,
      }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 text-center shadow-2xl group"
    >
      {/* Glow Effect */}
      <div
        className={`absolute -top-16 -right-16 h-40 w-40 rounded-full blur-3xl opacity-20 ${color}`}
      ></div>

      {/* Floating Icon */}
      <motion.div
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="flex justify-center text-cyan-400 text-5xl"
      >
        {icon}
      </motion.div>

      {/* Number */}
      <motion.h2
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-5xl font-bold text-white mt-6"
      >
        {number}+
      </motion.h2>

      {/* Title */}
      <p className="text-gray-300 mt-4 text-lg">
        {title}
      </p>

      {/* Animated Bottom Line */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        transition={{ duration: 1.2 }}
        className="mt-8 h-1 rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500"
      />
    </motion.div>
  );
}

export default CounterCard;