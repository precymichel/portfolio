import { motion } from "framer-motion";
import profile from "../assets/images/profile.png";
import { FaReact,FaHtml5, FaCss3Alt } from "react-icons/fa";
import { Download } from "lucide-react";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-slate-950 flex items-center pt-24 lg:pt-20 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-80 h-80 bg-cyan-500/20 blur-[150px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-600/20 blur-[150px] rounded-full"></div>

      <div className="max-w-7xl mx-auto w-full px-6">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left order-2 lg:order-1"
          >

            <p className="text-cyan-400 text-lg font-semibold">
              👋 Hello, I'm
            </p>

            <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">

              <span className="bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
                Michel Prescilla V
              </span>

            </h1>

            <h2 className="mt-5 text-xl md:text-2xl font-semibold text-cyan-400">
              Software Developer | Fullstack Developer
            </h2>

            {/* Status Badge */}

            {/* Availability Status */}

<div className="flex justify-center lg:justify-start mt-6">

  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.6 }}
    className="flex items-center gap-3"
  >

    <span className="availability-dot"></span>

    <p className="availability-text">
      Available for Software Developer Roles
    </p>

  </motion.div>

</div>
            

            {/* Buttons */}

            <div className="flex flex-wrap justify-center lg:justify-start gap-5 mt-10">

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold shadow-xl"
              >
                <Download size={20} />
                Download Resume
              </motion.a>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex justify-center order-1 lg:order-2"
          >

            <div className="relative">

              {/* Rotating Ring */}

              <motion.div
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: 15,
                  ease: "linear",
                }}
                className="hidden md:block absolute -inset-6 rounded-full border-2 border-dashed border-cyan-400"
              />

              {/* Profile Image */}

              <motion.img
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 3,
                }}
                src={profile}
                alt="Michel Prescilla"
                className="w-56 sm:w-64 md:w-72 lg:w-80 rounded-full border-4 border-cyan-400 shadow-2xl object-cover mx-auto"
              />

              {/* Floating Icons */}

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="hidden md:block absolute -top-5 left-5 text-cyan-400 text-5xl"
              >
                <FaReact />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="hidden md:block absolute bottom-0 -left-8 text-orange-500 text-5xl"
              >
                <FaHtml5 />
              </motion.div>

              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2.3 }}
                className="hidden md:block absolute top-20 -right-8 text-blue-500 text-5xl"
              >
                <FaCss3Alt />
              </motion.div>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}

export default Hero;
