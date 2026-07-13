import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-zinc-950 border-b border-yellow-500 px-8 py-5 flex justify-between items-center">

      <Link
        to="/"
        className="text-yellow-400 text-2xl font-bold tracking-wider"
      >
        ⚡ ICHINOKATA
      </Link>

      <div className="flex gap-8 text-white">

        <Link to="/">Home</Link>

        <Link to="/explore">Explore</Link>

        <Link to="/quiz">Quiz</Link>

        <Link to="/flashcards">Flashcards</Link>

      </div>

    </nav>
  );
}