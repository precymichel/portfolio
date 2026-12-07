import { motion } from "framer-motion";
import { GraduationCap, School } from "lucide-react";

function Education() {
  return (
    <section 
    id="education"
    className="bg-slate-900 py-24 px-6">

      <motion.h2
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl font-bold text-center text-white mb-16"
      >
        Education
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {/* College */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={{
            scale: 1.04,
            y: -10,
          }}
          transition={{ duration: 0.5 }}
          className="bg-white/10 backdrop-blur-lg
          border border-white/20
          rounded-3xl
          p-8
          shadow-xl"
        >

          <GraduationCap
            size={50}
            className="text-indigo-400"
          />

          <h2 className="text-2xl font-bold text-white mt-5">
            Bachelor of Technology
          </h2>

          <p className="text-cyan-300 mt-2">
            Computer Science & Engineering
          </p>

          <p className="text-gray-300 mt-4">
            Christ College of Engineering & Technology
          </p>

          <p className="text-gray-400 mt-3">
            2022 – 2026
          </p>

          <span className="inline-block mt-6 bg-indigo-600 px-4 py-2 rounded-full">
            CGPA : 8.84
          </span>

        </motion.div>

        {/* School */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={{
            scale: 1.04,
            y: -10,
          }}
          transition={{ duration: 0.5 }}
          className="bg-white/10 backdrop-blur-lg
          border border-white/20
          rounded-3xl
          p-8
          shadow-xl"
        >

          <School
            size={50}
            className="text-cyan-400"
          />

          <h2 className="text-2xl font-bold text-white mt-5">
            Higher Secondary
          </h2>

          <p className="text-cyan-300 mt-2">
            Computer Science
          </p>

          <p className="text-gray-300 mt-4">
            Thiruvalluvar Government Girls Higher Secondary School
          </p>

          <p className="text-gray-400 mt-3">
            2020 – 2022
          </p>

          <span className="inline-block mt-6 bg-cyan-600 px-4 py-2 rounded-full">
            81%
          </span>

        </motion.div>

      </div>

    </section>
  );
}

export default Education;
