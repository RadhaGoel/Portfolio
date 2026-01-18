import { GraduationCap, Briefcase, Code } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="bg-gray-800/50 backdrop-blur-md rounded-3xl p-10 border border-purple-500/20 hover:border-purple-500/40 transition">
          
          {/* Education */}
          <div className="flex gap-4 mb-8">
            <GraduationCap size={32} className="text-purple-400 mt-1" />
            <div>
              <h3 className="text-2xl font-semibold mb-1">Education</h3>
              <p className="text-gray-300">
                B.Tech in Computer Science Engineering
              </p>
              <p className="text-gray-400">
                Pre-Final Year • Expected 2026
              </p>
            </div>
          </div>

          {/* Experience */}
          <div className="flex gap-4 mb-8">
            <Briefcase size={32} className="text-cyan-400 mt-1" />
            <div>
              <h3 className="text-2xl font-semibold mb-1">Experience</h3>
              <p className="text-gray-300">
                Built multiple full-stack and AI-driven projects
              </p>
              <p className="text-gray-400">
                Focused on scalable systems & real-world problem solving
              </p>
            </div>
          </div>

          {/* Story */}
          <div className="flex gap-4">
            <Code size={32} className="text-pink-400 mt-1" />
            <div>
              <h3 className="text-2xl font-semibold mb-2">My Story</h3>
              <p className="text-gray-300 leading-relaxed">
                I’m a passionate software developer who enjoys turning complex
                ideas into clean, scalable applications. My core interests lie
                in full-stack development, system design, and applied AI.
                <br /><br />
                I believe in learning by building, writing clean code, and
                continuously improving through real projects rather than just
                tutorials.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
