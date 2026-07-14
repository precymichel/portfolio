import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
function ProjectCard({
  title,
  description,
  tech,
  image,
  github,
  demo,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{
        y: -12,
        scale: 1.03,
      }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden rounded-3xl
      bg-white/10 backdrop-blur-lg
      border border-white/20
      shadow-xl"
    >
      {/* Image */}
      <div className="overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.4 }}
          src={image}
          alt={title}
          className="w-full h-56 object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-6">

        <h2 className="text-2xl font-bold text-white">
          {title}
        </h2>

        <p className="text-gray-300 mt-3">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mt-5">
          {tech.map((item, index) => (
            <span
              key={index}
              className="bg-indigo-600/30
              text-cyan-300
              px-3 py-1
              rounded-full
              text-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex gap-4 mt-8">

          <motion.a
            whileHover={{ scale: 1.1 }}
            href={github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2
            bg-indigo-600
            px-5 py-3
            rounded-xl"
          >
            <FaGithub size={20} />
            GitHub
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.1 }}
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2
            bg-cyan-600
            px-5 py-3
            rounded-xl"
          >
            <ExternalLink size={20} />
            Live Demo
          </motion.a>

        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;