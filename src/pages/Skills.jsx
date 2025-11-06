import React from "react";

// Updated groups array with a new Machine Learning section
const groups = [
  {
    name: "Programming Languages",
    items: ["C", "C++", "Python", "Java"],
  },
  {
    name: "Web Development & Frameworks",
    items: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js"],
  },
  {
    name: "Databases",
    items: ["SQL", "MongoDB", "Firebase"],
  },
  // --- NEW GROUP ADDED HERE ---
  {
    name: "Machine Learning",
    items: ["Neural Networks", "TensorFlow", "scikit-learn", "Pandas", "NumPy"],
  },
  {
    name: "Tools, Platforms & Other Skills",
    items: [
      "Data structures and algorithms",
      "Unix shell programming",
      "Figma",
      "Windows",
      "MS Office",
      "Solid Edge",
      "LaTeX",
      "Markdown",
    ],
  },
];

export default function Skills() {
  return (
    <section>
      <h1 className="text-3xl font-bold mb-8 text-center">Skills</h1>

      <div className="space-y-8">
        {groups.map((g) => (
          <div
            key={g.name}
            className="rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <h2 className="text-lg font-semibold">{g.name}</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span
                  key={s}
                  className="px-3 py-1 rounded-full text-sm border border-white/10 bg-black/20"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
