import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";
import useMousePosition from "../hooks/useMousePosition";

export default function Hero() {
  const { x, y } = useMousePosition(); // ✅ FIX

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
    >
      {/* Cursor-reactive Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div
          className="absolute w-[500px] h-[500px] bg-purple-500 rounded-full blur-3xl opacity-20 transition-all duration-300 ease-out"
          style={{
            top: `${y}%`,
            left: `${x}%`,
            transform: "translate(-50%, -50%)",
          }}
        />

        <div
          className="absolute w-[400px] h-[400px] bg-cyan-500 rounded-full blur-3xl opacity-20 transition-all duration-300 ease-out"
          style={{
            top: `${100 - y}%`,
            left: `${100 - x}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="text-center max-w-3xl">
        {/* Profile Image */}
        <div className="flex justify-center mb-8">
          <img
            src="/myphoto.jpeg"
            alt="Your Name"
            className="w-40 h-40 rounded-full border-4 border-purple-500 shadow-xl hover:scale-105 transition"
          />
        </div>

        <h1 className="text-6xl font-bold mb-4 leading-tight">
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
            Full Stack Developer
          </span>
        </h1>

        <p className="text-xl text-gray-300 mb-8">
          B.Tech CSE • Pre-Final Year • Building real-world products with code
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="#contact"
            className="px-8 py-3 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-semibold hover:scale-110 transition shadow-lg"
          >
            Get In Touch
          </a>

          <a
            href="/Radha_goel_resume (1).pdf"
            download
            className="px-8 py-3 border-2 border-purple-500 rounded-full font-semibold hover:bg-purple-500/20 transition"
          >
            Download Resume
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 justify-center">
          <a href="https://github.com/RadhaGoel" className="hover:text-purple-400 transition">
            <Github size={28} />
          </a>
          <a href="https://www.linkedin.com/in/radha-g-9489b8264/" className="hover:text-purple-400 transition">
            <Linkedin size={28} />
          </a>
          <a href="mailto:rgoel5934@gmail.com" className="hover:text-purple-400 transition">
            <Mail size={28} />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 animate-bounce text-purple-400">
        <ChevronDown size={32} />
      </div>
    </section>
  );
}
