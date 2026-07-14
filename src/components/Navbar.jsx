import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const menuItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto h-20 px-6 flex justify-between items-center">

        {/* Logo */}

        <motion.a
          href="#home"
          whileHover={{ scale: 1.08 }}
          className="text-3xl font-black tracking-wide"
        >
          <span className="text-cyan-400">&lt;</span>
          <span className="text-white">Michel</span>
          <span className="text-indigo-500">Dev</span>
          <span className="text-cyan-400">/&gt;</span>
        </motion.a>

        {/* Desktop Menu */}

        <ul className="hidden lg:flex items-center gap-8">

          {menuItems.map((item) => (

            <li key={item.name}>

              <a
                href={item.href}
                className="nav-link"
              >
                {item.name}
              </a>

            </li>

          ))}

        </ul>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-white"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {open && (

          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-slate-900/95 backdrop-blur-xl"
          >

            <div className="flex flex-col items-center gap-6 py-8">

              {menuItems.map((item) => (

                <a
                  key={item.name}
                  href={item.href}
                  className="nav-link"
                  onClick={() => setOpen(false)}
                >
                  {item.name}
                </a>

              ))}

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </motion.nav>
  );
}

export default Navbar;