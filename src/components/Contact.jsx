import { Mail, Linkedin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Let’s Connect
        </h2>

        <p className="text-xl text-gray-300 mb-12">
          I’m open to internships, full-time roles, collaborations,
          or just a good tech conversation.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="mailto:rgoel5934@gmail.com"
            className="flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full font-semibold hover:scale-110 transition shadow-lg"
          >
            <Mail size={20} />
            Send Email
          </a>

          <a
            href="https://www.linkedin.com/in/radha-g-9489b8264/"
            target="_blank"
            className="flex items-center justify-center gap-3 px-8 py-4 border-2 border-purple-500 rounded-full font-semibold hover:bg-purple-500/20 transition"
          >
            <Linkedin size={20} />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
