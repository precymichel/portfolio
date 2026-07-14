import { motion } from "framer-motion";

function Experience() {
  return (
    <section 
    id="experience"
    className="bg-slate-800 text-white py-24 px-6">

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl font-bold text-center mb-16"
      >
        Experience
      </motion.h2>

      <div className="max-w-5xl mx-auto space-y-10">

        {/* Experience 1 */}

        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-slate-900 rounded-3xl p-8 shadow-xl border border-slate-700"
        >

          <h3 className="text-3xl font-bold text-indigo-400">
            Wagtail CMS Intern
          </h3>

          <p className="text-cyan-400 mt-2">
            IFP | August 2025
          </p>

          <ul className="mt-6 space-y-3 text-gray-300">
            <li>✔ Managed pages using Wagtail CMS & Django</li>
            <li>✔ Added content through Wagtail Admin</li>
            <li>✔ Built responsive pages using HTML & CSS</li>
          </ul>

        </motion.div>

        {/* Experience 2 */}

        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-slate-900 rounded-3xl p-8 shadow-xl border border-slate-700"
        >

          <h3 className="text-3xl font-bold text-indigo-400">
            IoT Intern
          </h3>

          <p className="text-cyan-400 mt-2">
            Vels Technologies | October 2023
          </p>

          <ul className="mt-6 space-y-3 text-gray-300">
            <li>✔ Worked with Python</li>
            <li>✔ Arduino Programming</li>
            <li>✔ Sensor Integration</li>
            <li>✔ Automation Projects</li>
          </ul>

        </motion.div>

      </div>

    </section>
  );
}

export default Experience;