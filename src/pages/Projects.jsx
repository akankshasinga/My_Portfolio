import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const cards = [
  {
    title: "Neuro Fuzzy Handwritten Digit Recognition",
    desc: "A Neuro-Fuzzy hybrid system for handwritten digit recognition using MNIST. Combines neural learning and fuzzy reasoning to improve accuracy and interpretability in classifying visually similar digits.",
    tech: ["Python", "Keras", "Neural Networks", "Machine Learning"],
    link: "https://github.com/akankshasinga/Neuro_Fuzzy_Handwritten_Digit_Recognition",
  },
  {
    title: "Smart Surveillance System",
    desc: "A smart surveillance system that detects and tracks moving faces in real time and also allows image uploads to detect humans in static images, displaying their bounding box dimensions.",
    tech: ["Python", "OpenCV", "NumPy", "Computer Vision", "Image Processing"],
    link: "https://github.com/akankshasinga/Smart-Surveillance-System",
  },
  {
    title: "Contact Manager Application",
    desc: "A backend Contact Manager Application built with Node.js and Express.js, featuring RESTful APIs, middleware integration, and secure database connectivity. It supports full CRUD operations for managing contacts with efficient error handling and a modular, scalable architecture.",
    tech: ["Node.js", "Express.js", "MongoDB", "RESTful APIs"],
    link: "https://github.com/akankshasinga/Contact_Manager_Application",
  },

  {
    title: "Quiz Master",
    desc: "An interactive quiz web application built with React and Context API for state management. It dynamically displays multiple-choice questions, tracks progress and scores in real time, and provides a restart feature. Designed with clean UI, modular components, and smooth user experience.",
    tech: ["React", "JavaScript", "HTML", "CSS", "Context API"],
    link: "https://github.com/akankshasinga/Quiz_Master",
  },
];

export default function Projects() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-8">Projects</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {cards.map((p) => (
          <motion.article
            key={p.title}
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:shadow-purple-500/30"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-semibold text-purple-300">
                {p.title}
              </h3>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="opacity-80 hover:opacity-100"
                aria-label="Open project"
                title="Open project"
              >
                <ExternalLink className="h-5 w-5" />
              </a>
            </div>
            <p className="mt-2 text-gray-300">{p.desc}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="px-2 py-1 rounded-lg text-xs border border-white/10 bg-white/10"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-3 text-xs text-gray-400">{p.dates}</div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
