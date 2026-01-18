import { Github, ExternalLink } from "lucide-react";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-800/50 backdrop-blur-md rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/60 transition hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
            >
              {/* Top Gradient Bar */}
              <div
                className={`h-2 w-full rounded-full bg-gradient-to-r ${project.color} mb-6`}
              />

              <h3 className="text-2xl font-bold mb-2">
                {project.title}
              </h3>

              <p className="text-sm text-cyan-400 mb-3">
                🚀 {project.impact}
              </p>

              <p className="text-gray-300 mb-5 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm rounded-full bg-purple-500/20 border border-purple-500/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition"
                >
                  <Github size={18} />
                  Code
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition"
                >
                  <ExternalLink size={18} />
                  Live
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
