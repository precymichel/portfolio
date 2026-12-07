import { motion } from "framer-motion";
import { Quote } from "lucide-react";

function About() {
  return (
    <section
      id="about"
      className="relative bg-slate-950 py-24 px-6 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500 blur-[180px] opacity-20 rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 blur-[180px] opacity-20 rounded-full"></div>

      {/* Heading */}

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center text-5xl md:text-6xl font-bold text-white"
      >
        About{" "}
        <span className="bg-gradient-to-r from-cyan-400 to-indigo-500 bg-clip-text text-transparent">
          Me
        </span>
      </motion.h2>

      {/* Quote */}

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 text-center text-xl italic text-gray-400 max-w-3xl mx-auto"
      >
        "Building beautiful digital experiences, one line of code at a time."
      </motion.p>

      {/* Card */}

      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.5 }}
        className="relative mt-16 max-w-4xl mx-auto rounded-3xl
        border border-white/10
        bg-white/5
        backdrop-blur-xl
        p-8 md:p-12
        shadow-2xl"
      >
        {/* Quote Icon */}

        <motion.div
          animate={{
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 5,
          }}
          className="w-16 h-16 rounded-full
          bg-gradient-to-r from-cyan-500 to-indigo-600
          flex items-center justify-center
          mb-8"
        >
          <Quote size={30} className="text-white" />
        </motion.div>

        <h3 className="text-3xl font-bold text-white mb-6">
          Software Developer
        </h3>

        <p className="text-gray-300 leading-8 text-lg">

I'm a passionate Software Developer and B.Tech Computer Science graduate (2026) with an interest in building responsive web applications, scalable software solutions, and AI-powered applications.
I work with Python, Java, JavaScript, React.js, HTML, CSS, and SQL. I enjoy solving problems, learning new technologies, and transforming ideas into practical applications.
Let's build something meaningful together!

         </p>
      </motion.div>
    </section>
  );
}

export default About;
