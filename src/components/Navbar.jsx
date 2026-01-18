import useActiveSection from "../hooks/useActiveSection";

export default function Navbar() {
  const active = useActiveSection();

  return (
    <nav className="fixed top-0 w-full bg-gray-900/80 backdrop-blur z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <span className="font-bold text-xl text-purple-400">Radha Goel</span>

        <div className="flex gap-6">
          {["about","projects","skills","contact"].map(id => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? "text-purple-400" : "text-gray-300"}
            >
              {id.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
