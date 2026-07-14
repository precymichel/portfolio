import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_xvlhep9",
        "template_nni2obb",
        form.current,
        "lB7_AXpubiNVr0QpF"
      )
      .then(
        () => {
          alert("Thank you for reaching out. I'll get back to you soon.");
          form.current.reset();
        },
        () => {
          alert("Failed to send message.");
        }
      );
  };

  return (
    <section
      id="contact"
      className="bg-slate-950 py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center text-white"
        >
          Contact{" "}
          <span className="text-cyan-400">
            Me
          </span>
        </motion.h2>

        <p className="text-center text-gray-400 mt-5 max-w-2xl mx-auto">
          Interested in working together or have a project in mind?
          Feel free to send me a message. I'll get back to you as soon
          as possible.
        </p>

        <div className="grid lg:grid-cols-2 gap-16 mt-20">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >

            <h3 className="text-3xl font-bold text-white">
              Let's Connect
            </h3>

            <p className="text-gray-400 mt-6 leading-8">
              I'm currently open to Frontend Developer opportunities,
              internships and freelance projects.
            </p>

            <div className="mt-10 space-y-6">

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center">
                  <FaEnvelope className="text-white text-xl" />
                </div>

                <div>
                  <p className="text-gray-400">
                    Email
                  </p>

                  <p className="text-white">
                    prescillamichel5@gmail.com
                  </p>
                </div>

              </div>

            </div>

            {/* Social Icons */}

            <div className="flex gap-6 mt-10">

              <a
                href="https://github.com/precymichel"
                target="_blank"
                rel="noreferrer"
                className="text-3xl text-white hover:text-cyan-400 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/prescilla-399512286/"
                target="_blank"
                rel="noreferrer"
                className="text-3xl text-white hover:text-cyan-400 transition"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:prescillamichel5@gmail.com"
                className="text-3xl text-white hover:text-cyan-400 transition"
              >
                <FaEnvelope />
              </a>

            </div>

          </motion.div>

          {/* Contact Form */}

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8"
          >

            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full mb-5 bg-slate-900 border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400"
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full mb-5 bg-slate-900 border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full mb-5 bg-slate-900 border border-gray-700 rounded-xl px-5 py-4 text-white outline-none focus:border-cyan-400"
            />

            <textarea
              rows="6"
              name="message"
              placeholder="Write your message..."
              required
              className="w-full mb-6 bg-slate-900 border border-gray-700 rounded-xl px-5 py-4 text-white outline-none resize-none focus:border-cyan-400"
            />

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-semibold hover:scale-[1.02] transition"
            >
              Send Message
            </button>

          </motion.form>

        </div>

      </div>
    </section>
  );
}

export default Contact;