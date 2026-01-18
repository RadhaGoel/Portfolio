import { skills } from "../data/Skills";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {Object.entries(skills).map(([category, items]) => (
            <div
              key={category}
              className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition"
            >
              <h3 className="text-2xl font-semibold mb-6 text-purple-400">
                {category}
              </h3>

              <div className="space-y-4">
                {items.map((skill, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-gray-300">
                      {skill.name}
                    </span>
                    <span className="text-sm text-gray-400">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
