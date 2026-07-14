import { motion } from "framer-motion";
import {ExternalLink } from "lucide-react";
import simplilearn from "../assets/certificates/simplilearn.png";
import oracle from "../assets/certificates/oracle.png";
import kaggle from "../assets/certificates/kaggle.png";
import aws from "../assets/certificates/aws.png";

function Certifications() {

  const certificates = [
     {
    title: "Front End Development",
    provider: "Simplilearn",
    year: "2025",
    image: simplilearn,
    link:"https://drive.google.com/file/d/1f695opTUMZ7s_WLPmi2-TBBCylXDodGG/view?usp=sharing",
  },

  {
    title: "Oracle SQL Certification",
    provider: "Oracle",
    year: "2025",
    image: oracle,
    link:"https://drive.google.com/file/d/1T8wgXx88fC8edFBV6xGDaQsbVtxc611d/view?usp=sharing",
  },

  {
    title: "Python Certification",
    provider: "Kaggle",
    year: "2025",
    image: kaggle,
    link: "https://www.kaggle.com/learn/certification/michelprecy/python",
  },

  {
    title: "AWS Cloud Essentials",
    provider: "AWS Academy",
    year: "2025",
    image: aws,
    link: "https://drive.google.com/file/d/1zjptU2rcWLkZbWw-gyA7oONsTfqaF8mU/view?usp=sharing",
  },
   

  ];

  return (
    <section id="certifications"
    className="bg-slate-800 py-24 px-6">

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-5xl font-bold text-center text-white mb-16"
      >
        Certifications
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">

        {certificates.map((certificate, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
            transition={{ duration: 0.5 }}

            className="relative overflow-hidden
            rounded-3xl
            bg-white/10
            backdrop-blur-xl
            border border-white/20
            shadow-2xl
            p-8
            group"
          >
{/* Glow Effect */}

<div className="absolute -top-20 -right-20 h-52 w-52 rounded-full bg-indigo-600 opacity-20 blur-3xl group-hover:opacity-40 transition duration-700"></div>

<img
  src={certificate.image}
  alt={certificate.title}
  className="w-full h-52 object-cover rounded-2xl border border-slate-600"
/>

<h3 className="text-2xl font-bold text-white mt-6">
  {certificate.title}
</h3>

<p className="text-cyan-300 mt-3">
  {certificate.provider}
</p>

<p className="text-gray-400 mt-2">
  {certificate.year}
</p>

<motion.a
  whileHover={{ scale: 1.08 }}
  href={certificate.link}
  target="_blank"
  rel="noreferrer"
  className="mt-8 inline-flex items-center gap-2 bg-indigo-600 px-5 py-3 rounded-xl text-white"
>
  <ExternalLink size={18} />
  View Certificate
</motion.a>

            
          

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Certifications