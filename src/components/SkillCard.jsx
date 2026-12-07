
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaDatabase,
} from "react-icons/fa";

const icons = {
  HTML: <FaHtml5 className="text-orange-500 text-3xl" />,
  CSS: <FaCss3Alt className="text-blue-500 text-3xl" />,
  JavaScript: <FaJs className="text-yellow-400 text-3xl" />,
  React: <FaReact className="text-cyan-400 text-3xl" />,
  Python: <FaPython className="text-green-400 text-3xl" />,
  SQL: <FaDatabase className="text-purple-400 text-3xl" />,
};

function SkillCard({ skill, percentage }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{
        y: -5,
        scale: 1.02,
        rotate: 1,
      }}
      transition={{
        duration: 0.5,
      }}
      className="relative overflow-hidden rounded-xl
      bg-white/10 backdrop-blur-xl
      border border-white/20
      p-4 max-w-xs mx-auto w-full
      shadow-xl
      group"
    >
      {/* Animated Glow */}
      <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-indigo-500 opacity-20 blur-3xl group-hover:opacity-50 transition duration-700"></div>

      <motion.div
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="flex justify-center"
      >
        {icons[skill]}
      </motion.div>

      <h3 className="text-lg font-bold text-center mt-3 text-white">
        {skill}
      </h3>

      <div className="mt-4">
        <div className="flex justify-between text-gray-300 mb-2">
          <span>Skill Level</span>
          <span>{percentage}%</span>
        </div>

        <div className="h-3 rounded-full bg-gray-700 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${percentage}%` }}
            transition={{ duration: 1.5 }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default SkillCard;
