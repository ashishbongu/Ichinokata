import { useEffect, useState } from "react";
import forgeBg from "../assets/hero1.jpg";

export default function Quiz() {
  const [quiz, setQuiz] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    try {
      const stored = localStorage.getItem("quiz");
      if (stored) {
        setQuiz(JSON.parse(stored));
      }
    } catch {
      alert("Invalid quiz data.");
    }
  }, []);

  if (!quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090B] text-white">
        No Quiz Found
      </div>
    );
  }

  const question = quiz.questions[current];

  const selectAnswer = (index) => {
    setAnswers((prev) => ({
      ...prev,
      [current]: index,
    }));
  };

  const submitQuiz = () => {
    localStorage.setItem("answers", JSON.stringify(answers));
    window.location.href = "/results";
  };

  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background */}

      <img
        src={forgeBg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-black/75" />

      <div className="relative mx-auto max-w-7xl px-5 py-16">

        <h1
          className="text-center text-4xl md:text-5xl text-white"
          style={{ fontFamily: '"Cinzel", serif' }}
        >
          THE ARENA
        </h1>

        <div className="mx-auto mt-4 h-[2px] w-36 rounded-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent" />

        <p className="mt-4 text-center text-zinc-300">
          Answer every challenge and forge your knowledge.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-4">

          {/* Sidebar */}

          <div className="rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl">

            <h2 className="mb-5 text-xl font-semibold text-white">
              Questions
            </h2>

            <div className="grid grid-cols-5 gap-3">

              {quiz.questions.map((_, index) => (

                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-11 rounded-xl font-semibold transition ${
                    current === index
                      ? "bg-yellow-400 text-black"
                      : answers[index] !== undefined
                      ? "bg-green-600 text-white"
                      : "bg-zinc-900 hover:bg-zinc-800"
                  }`}
                >
                  {index + 1}
                </button>

              ))}

            </div>

          </div>

          {/* Question Card */}

          <div className="lg:col-span-3 rounded-3xl border border-white/10 bg-black/40 p-8 backdrop-blur-xl">

            <div className="flex items-center justify-between">

              <h2
                className="text-3xl text-white"
                style={{ fontFamily: '"Cinzel", serif' }}
              >
                Question {current + 1}
              </h2>

              <span className="rounded-full bg-yellow-400 px-4 py-2 text-black font-semibold">
                {current + 1} / {quiz.questions.length}
              </span>

            </div>

            <p className="mt-8 text-xl leading-9 text-zinc-200">
              {question.question}
            </p>

            <div className="mt-10 space-y-4">

              {question.options.map((option, index) => (

                <button
                  key={index}
                  onClick={() => selectAnswer(index)}
                  className={`w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
                    answers[current] === index
                      ? "border-yellow-400 bg-yellow-400 text-black"
                      : "border-zinc-700 bg-zinc-900/70 text-white hover:border-yellow-400 hover:bg-zinc-800"
                  }`}
                >
                  <span className="font-semibold mr-3">
                    {String.fromCharCode(65 + index)}.
                  </span>

                  {option}
                </button>

              ))}

            </div>

            <div className="mt-10 flex justify-between">

              <button
                disabled={current === 0}
                onClick={() => setCurrent(current - 1)}
                className="rounded-xl border border-white/20 bg-black/40 px-6 py-3 text-white transition hover:border-yellow-400 disabled:opacity-40"
              >
                Previous
              </button>

              {current === quiz.questions.length - 1 ? (

                <button
                  onClick={submitQuiz}
                  className="rounded-xl bg-yellow-400 px-8 py-3 font-semibold text-black transition hover:bg-yellow-300"
                >
                  Submit Quiz
                </button>

              ) : (

                <button
                  onClick={() => setCurrent(current + 1)}
                  className="rounded-xl bg-yellow-400 px-8 py-3 font-semibold text-black transition hover:bg-yellow-300"
                >
                  Next
                </button>

              )}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}