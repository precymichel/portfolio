import { motion } from "framer-motion";

import {
  FolderGit2,
  Award,
  Code2,
  Briefcase,
} from "lucide-react";

import CounterCard from "./CounterCard";

function Achievements() {
  return (
    <section id="achievements"
    className="relative overflow-hidden bg-slate-900 py-28">

      {/* Background Glow */}

      <div className="absolute top-20 left-20 h-80 w-80 rounded-full bg-indigo-600 blur-[140px] opacity-20"></div>

      <div className="absolute bottom-20 right-20 h-80 w-80 rounded-full bg-cyan-500 blur-[140px] opacity-20"></div>

      {/* Heading */}

      <motion.h2

        initial={{ opacity: 0, y: -40 }}

        whileInView={{ opacity: 1, y: 0 }}

        transition={{ duration: 0.8 }}

        className="text-center text-5xl font-bold text-white"

      >

        Achievements

      </motion.h2>

      <motion.p

        initial={{ opacity: 0 }}

        whileInView={{ opacity: 1 }}

        transition={{ delay: 0.3 }}

        className="text-center text-gray-400 mt-5 mb-20"

      >

        My journey as a Frontend Developer

      </motion.p>

      {/* Cards */}

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-10 max-w-7xl mx-auto px-6">

        <CounterCard
          icon={<FolderGit2 size={45} />}
          number={5}
          title="Projects Completed"
          color="bg-indigo-500"
        />

        <CounterCard
          icon={<Award size={45} />}
          number={7}
          title="Certifications"
          color="bg-yellow-500"
        />

        <CounterCard
          icon={<Code2 size={45} />}
          number={5}
          title="Technical Skills"
          color="bg-cyan-500"
        />

        <CounterCard
          icon={<Briefcase size={45} />}
          number={2}
          title="Internships"
          color="bg-pink-500"
        />

      </div>

    </section>
  );
}

export default Achievements;