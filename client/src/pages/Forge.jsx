import { useState } from "react";
import forgeBg from "../assets/hero1.jpg";
import { generateQuiz } from "../services/api";

export default function Forge() {
  const [topic, setTopic] = useState("");
  const [notes, setNotes] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [questionCount, setQuestionCount] = useState(10);
  const [loading, setLoading] = useState(false);
  const difficulties = ["Easy", "Medium", "Hard"];
  const counts = [5, 10, 15, 20];

  const handleGenerate = async () => {
    if (!topic.trim() && !notes.trim()) {
      alert("Enter a topic or paste notes.");
      return;
    }
  
    try {
      setLoading(true);
  
      const data = await generateQuiz({
        topic,
        notes,
        difficulty,
        questionCount,
      });
  
      console.log(data);
  
      localStorage.setItem(
        "quiz",
        JSON.stringify(data)
      );
      
      window.location.href = "/quiz";
  
      // navigate later
  
    } catch (err) {
      alert("Failed to generate quiz.");
    } finally {
      setLoading(false);
    }
  };



  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background */}
      <img
        src={forgeBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/70" />

      {/* Content */}
      <div className="relative flex min-h-screen items-center justify-center px-5 py-20">

        <div className="w-full max-w-5xl rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl md:p-10">

          <h1
            className="text-center text-2xl font-semibold text-white md:text-4xl"
            style={{ fontFamily: '"Cinzel", serif' }}
          >
            FORGE YOUR CHALLENGE
          </h1>

          <div className="mx-auto mt-5 h-[2px] w-36 rounded-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

          <p className="mt-4 text-center text-zinc-300">
            Generate AI-powered quizzes from a topic or your study notes.
          </p>

          {/* Topic */}

          <div className="mt-8">

            <label className="mb-2 block text-white">
              Topic
            </label>

            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Indian cricket team"
              className="w-full rounded-2xl border border-zinc-700 bg-zinc-900/80 p-4 text-white outline-none transition focus:border-yellow-400"
            />

          </div>

          {/* Difficulty + Questions */}

          <div className="mt-8 grid gap-8 md:grid-cols-2">

            {/* Difficulty */}

            <div>

              <label className="mb-3 block text-white">
                Difficulty
              </label>

              <div className="flex flex-wrap gap-3">

                {difficulties.map((item) => (

                  <button
                    key={item}
                    onClick={() => setDifficulty(item)}
                    className={`rounded-xl px-5 py-3 font-medium transition ${
                      difficulty === item
                        ? "bg-yellow-400 text-black"
                        : "border border-zinc-700 bg-zinc-900/80 text-white hover:border-yellow-400"
                    }`}
                  >
                    {item}
                  </button>

                ))}

              </div>

            </div>

            {/* Question Count */}

            <div>

              <label className="mb-3 block text-white">
                Questions
              </label>

              <div className="flex flex-wrap gap-3">

                {counts.map((item) => (

                  <button
                    key={item}
                    onClick={() => setQuestionCount(item)}
                    className={`rounded-xl px-5 py-3 font-medium transition ${
                      questionCount === item
                        ? "bg-yellow-400 text-black"
                        : "border border-zinc-700 bg-zinc-900/80 text-white hover:border-yellow-400"
                    }`}
                  >
                    {item}
                  </button>

                ))}

              </div>

            </div>

          </div>

          {/* Notes */}

          <div className="mt-8">

            <label className="mb-2 block text-white">
              Notes (Optional)
            </label>

            <textarea
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Paste your notes here..."
              className="w-full rounded-2xl border border-zinc-700 bg-zinc-900/80 p-4 text-white outline-none transition focus:border-yellow-400"
            />

          </div>

          {/* Button */}

          <div className="mt-8 flex justify-center">

            <button
              onClick={handleGenerate}
              className="rounded-2xl bg-yellow-400 px-10 py-4 text-lg font-semibold text-black transition duration-300 hover:scale-105 hover:bg-yellow-300"
            >
              {loading ? "Launching.." : "Launch"}
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}