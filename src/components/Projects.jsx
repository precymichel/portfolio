import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";

import shopease from "../assets/images/shopease.png";
import portfolio from "../assets/images/portfolio.png";
import fraud from "../assets/images/fraud.png";

function Projects() {
const projects = [
  {
    title: "AI System Monitor",
    description:
      "A real-time system monitoring application using Python, Streamlit and Machine Learning.",
    tech: ["Python", "Streamlit", "Machine Learning"],
    image: shopease,
    github: "https://github.com/precymichel/Ai-System-Monitor",
    demo: "https://ai-system-monitor-306n.onrender.com",
  },
  {
    title: "NOVA AI Knowledge Assistant",
    description:
      "An AI-powered knowledge assistant using RAG, FastAPI and React.",
    tech: ["React", "Python", "FastAPI", "ChromaDB"],
    image: portfolio,
    github: "https://github.com/precymichel/nova-ai-knowledge-assistant",
    demo: "#",
  },
  {
    title: "ProxiSpeak",
    description:
      "A full-stack virtual office application with real-time communication and proximity features.",
    tech: ["React", "Node.js", "Socket.IO", "MongoDB"],
    image: fraud,
    github: "https://github.com/precymichel/Proxispeak--Fullstack-app",
    demo: "https://proxispeak-beige.vercel.app",
  },
];

  return (
     <section
      id="projects"
      className="bg-slate-900 py-24 px-6 scroll-mt-24"
    >
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold text-center text-white mb-16"
      >
        My Projects
      </motion.h2>

      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-10 max-w-7xl mx-auto">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            tech={project.tech}
            image={project.image}
            github={project.github}
            demo={project.demo}
          />
        ))}
      </div>
      {/* View More Projects */}

<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="flex justify-center mt-16"
>
  <a
    href="https://github.com/precymichel"
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold shadow-lg hover:scale-105 transition"
  >
    View More Projects →
  </a>
</motion.div>
    </section>
  );
}

export default Projects;
